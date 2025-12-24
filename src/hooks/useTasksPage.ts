import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import type { Task } from "../components/TaskTable";
import { fetchTasks, createTask, updateTask, deleteTask, fetchTaskStates } from "../services/taskService";

export const useTasksPage = () => {
  const auth = useAuth();
  if (!auth) throw new Error("Auth context not found");
  const { token } = auth;

  // Form hooks
  const taskForm = useForm<{
    title: string;
    description: string;
    stateId: number;
  }>({
    defaultValues: {
      title: "",
      description: "",
      stateId: 0
    }
  });

  const filterForm = useForm<{
    stateId: number;
    fromDate: string;
    toDate: string;
    searchTitle: string;
  }>({
    defaultValues: {
      stateId: 0,
      fromDate: "",
      toDate: "",
      searchTitle: ""
    }
  });

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskStates, setTaskStates] = useState<{ Id: number; Name: string }[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  // Pagination and filters
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentFilters, setCurrentFilters] = useState<{
    stateId?: number;
    fromDate?: string;
    toDate?: string;
  }>({});

  // Search state
  const [searchTitle, setSearchTitle] = useState("");

  // Sorting
  const [sortField, setSortField] = useState<string>('Id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState("");
  const [editingTaskDescription, setEditingTaskDescription] = useState("");
  const [editingTaskStateId, setEditingTaskStateId] = useState<number>(0);

  const loadTasks = async (filters?: typeof currentFilters, page: number = 1, pageSizeParam?: number) => {
    if (!token) return;
    setLoadingTasks(true);
    try {
      const filterDto = {
        StateId: filters?.stateId || undefined,
        FromDate: filters?.fromDate || undefined,
        ToDate: filters?.toDate || undefined,
        Page: page,
        PageSize: pageSizeParam ?? pageSize
      };
      const data = await fetchTasks(token, filterDto);

      // Apply frontend sorting
      let sortedItems = [...data.Items];
      if (sortField === 'Id') {
        sortedItems.sort((a, b) => {
          const aValue = a.Id;
          const bValue = b.Id;
          if (sortDirection === 'asc') {
            return aValue - bValue;
          } else {
            return bValue - aValue;
          }
        });
      }

      // Apply frontend title search
      if (searchTitle.trim()) {
        sortedItems = sortedItems.filter(task =>
          task.Title.toLowerCase().includes(searchTitle.toLowerCase())
        );
      }

      setTasks(sortedItems);
      setTotalCount(data.TotalItems || data.TotalCount || 0);
      setTotalPages(data.TotalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      setTaskError((err as Error).message);
    } finally {
      setLoadingTasks(false);
    }
  };

  const loadTaskStates = async () => {
    if (!token) return;
    try {
      const data = await fetchTaskStates(token);
      setTaskStates(data);
      if (data.length > 0) {
        taskForm.setValue("stateId", data[0].Id);
      }
    } catch (err) {
      console.error("Error loading task states:", err);
    }
  };

  useEffect(() => {
    if (token) {
      loadTasks();
      loadTaskStates();
    }
  }, [token]);

  // Effect for search filtering
  useEffect(() => {
    if (token) {
      loadTasks(currentFilters, 1);
    }
  }, [searchTitle, token]);

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm("¿Eliminar esta tarea?")) return;
    try {
      await deleteTask(token!, id);
      loadTasks(currentFilters, currentPage);
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleFilter = async (data: { stateId: number; fromDate: string; toDate: string; searchTitle: string }) => {
    const filters = {
      stateId: data.stateId > 0 ? data.stateId : undefined,
      fromDate: data.fromDate || undefined,
      toDate: data.toDate || undefined
    };
    setCurrentFilters(filters);
    setSearchTitle(data.searchTitle);
    await loadTasks(filters, 1);
  };

  const handleClearFilters = async () => {
    filterForm.reset();
    setCurrentFilters({});
    setSearchTitle("");
    await loadTasks({}, 1);
  };

  const handlePageChange = async (page: number) => {
    await loadTasks(currentFilters, page);
  };

  const handlePageSizeChange = async (newPageSize: number) => {
    setCurrentPage(1);
    await loadTasks(currentFilters, 1, newPageSize);
    setPageSize(newPageSize);
  };

  const handleSort = (field: string) => {
    const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortDirection(newDirection);

    // Apply sorting to current tasks without making a new API call
    setTasks(prevTasks => {
      const sorted = [...prevTasks].sort((a, b) => {
        const aValue = a.Id;
        const bValue = b.Id;
        if (newDirection === 'asc') {
          return aValue - bValue;
        } else {
          return bValue - aValue;
        }
      });
      return sorted;
    });
  };

  const handleCreateTask = async (data: { title: string; description: string; stateId: number }) => {
    try {
      await createTask(token!, {
        Title: data.title,
        Description: data.description,
        StateId: data.stateId
      });
      taskForm.reset();
      loadTasks(currentFilters, currentPage);
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.Id);
    setEditingTaskTitle(task.Title);
    setEditingTaskDescription(task.Description || "");
    setEditingTaskStateId(task.StateId);
  };

  const handleUpdateTask = async () => {
    if (!editingTaskTitle.trim() || editingTaskId === null) return;
    try {
      await updateTask(token!, editingTaskId, {
        Title: editingTaskTitle,
        Description: editingTaskDescription,
        StateId: editingTaskStateId
      });
      setEditingTaskId(null);
      setEditingTaskTitle("");
      setEditingTaskDescription("");
      loadTasks(currentFilters, currentPage);
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return {
    // Forms
    taskForm,
    filterForm,

    // State
    tasks,
    taskStates,
    loadingTasks,
    taskError,
    currentPage,
    pageSize,
    totalCount,
    totalPages,
    searchTitle,
    sortField,
    sortDirection,
    editingTaskId,
    editingTaskTitle,
    editingTaskDescription,
    editingTaskStateId,

    // Actions
    setSearchTitle,
    handleDeleteTask,
    handleFilter,
    handleClearFilters,
    handlePageChange,
    handlePageSizeChange,
    handleSort,
    handleCreateTask,
    handleEditTask,
    handleUpdateTask,
    setEditingTaskTitle,
    setEditingTaskDescription,
    setEditingTaskStateId,
    setEditingTaskId: setEditingTaskId,
  };
};
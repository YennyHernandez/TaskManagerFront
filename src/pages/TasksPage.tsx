import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { TaskTable } from "../components/TaskTable";
import type { Task } from "../components/TaskTable";
import { fetchTasks, createTask, updateTask, deleteTask, fetchTaskStates } from "../services/taskService.ts";

export function TasksPage() {
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>;
  const { username, token, logout } = auth;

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestión de Tareas</h1>
              <p className="text-gray-600">Bienvenido, {username}</p>
            </div>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tareas</h2>

          {/* Filters and Search */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Filtros y Búsqueda</h3>
            <form onSubmit={filterForm.handleSubmit(handleFilter)} className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Buscar por título
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar tareas..."
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    {...filterForm.register("searchTitle")}
                    onChange={(e) => {
                      filterForm.setValue("searchTitle", e.target.value);
                      setSearchTitle(e.target.value);
                    }}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  {searchTitle && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchTitle("");
                          filterForm.setValue("searchTitle", "");
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
                {searchTitle && (
                  <p className="mt-1 text-sm text-blue-600">
                    Buscando: "{searchTitle}" ({tasks.length} resultados)
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  {...filterForm.register("stateId")}
                >
                  <option value={0}>Todos los estados</option>
                  {taskStates.map((s) => (
                    <option key={s.Id} value={s.Id}>
                      {s.Name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Desde
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  {...filterForm.register("fromDate")}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hasta
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  {...filterForm.register("toDate")}
                />
              </div>

              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
                >
                  Filtrar
                </button>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
                >
                  Limpiar
                </button>
              </div>
            </form>
          </div>

          {/* Tasks Table */}
          {loadingTasks ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : taskError ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">Error: {taskError}</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto mb-6">
                <TaskTable
                  tasks={tasks}
                  states={taskStates}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                  editingId={editingTaskId}
                  editingTitle={editingTaskTitle}
                  editingDescription={editingTaskDescription}
                  editingStateId={editingTaskStateId}
                  onEditingTitleChange={setEditingTaskTitle}
                  onEditingDescriptionChange={setEditingTaskDescription}
                  onEditingStateIdChange={setEditingTaskStateId}
                  onSaveEdit={handleUpdateTask}
                  onCancelEdit={() => {
                    setEditingTaskId(null);
                    setEditingTaskTitle("");
                    setEditingTaskDescription("");
                  }}
                  currentPage={currentPage}
                  totalCount={totalCount}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  onPageChange={handlePageChange}
                  onPageSizeChange={handlePageSizeChange}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onSort={handleSort}
                />
              </div>

              {/* Create Task Form */}
              <div className="border-t pt-6 mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Crear Nueva Tarea</h3>
                <form onSubmit={taskForm.handleSubmit(handleCreateTask)} className="max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Título *
                      </label>
                      <input
                        type="text"
                        placeholder="Título de la tarea"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        {...taskForm.register("title", {
                          required: "El título es requerido",
                          minLength: {
                            value: 3,
                            message: "El título debe tener al menos 3 caracteres"
                          },
                          maxLength: {
                            value: 100,
                            message: "El título no puede exceder 100 caracteres"
                          }
                        })}
                      />
                      {taskForm.formState.errors.title && (
                        <p className="mt-1 text-sm text-red-600">
                          {taskForm.formState.errors.title.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estado *
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        {...taskForm.register("stateId", {
                          required: "Debe seleccionar un estado",
                          min: {
                            value: 1,
                            message: "Debe seleccionar un estado válido"
                          }
                        })}
                      >
                        <option value={0}>Seleccionar estado</option>
                        {taskStates.map((s) => (
                          <option key={s.Id} value={s.Id}>
                            {s.Name}
                          </option>
                        ))}
                      </select>
                      {taskForm.formState.errors.stateId && (
                        <p className="mt-1 text-sm text-red-600">
                          {taskForm.formState.errors.stateId.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripción
                    </label>
                    <textarea
                      placeholder="Descripción de la tarea (opcional)"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      {...taskForm.register("description", {
                        maxLength: {
                          value: 500,
                          message: "La descripción no puede exceder 500 caracteres"
                        }
                      })}
                    />
                    {taskForm.formState.errors.description && (
                      <p className="mt-1 text-sm text-red-600">
                        {taskForm.formState.errors.description.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={taskForm.formState.isSubmitting}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-2 rounded-md transition-colors duration-200"
                  >
                    {taskForm.formState.isSubmitting ? "Creando..." : "Crear Tarea"}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
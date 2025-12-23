import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { StateTable } from "../components/StateTable";
import type { State } from "../components/StateTable";
import { TaskTable } from "../components/TaskTable";
import type { Task } from "../components/TaskTable";
import { fetchStates, createState, updateState, deleteState } from "../services/stateService.ts";
import { fetchTasks, createTask, updateTask, deleteTask, fetchTaskStates } from "../services/taskService.ts";

export function Dashboard() {
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>; 
  const { username, token, logout } = auth;

  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskStates, setTaskStates] = useState<{ Id: number; Name: string }[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskStateId, setNewTaskStateId] = useState<number>(0);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState("");
  const [editingTaskDescription, setEditingTaskDescription] = useState("");
  const [editingTaskStateId, setEditingTaskStateId] = useState<number>(0);

  const loadStates = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const data = await fetchStates(token);
      setStates(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async () => {
    if (!token) return;
    setLoadingTasks(true);
    try {
      const data = await fetchTasks(token);
      setTasks(data.Items || data);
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
      if (data.length > 0) setNewTaskStateId(data[0].Id);
    } catch (err) {
      console.error("Error loading task states:", err);
    }
  };

  useEffect(() => {
    if (token) {
      loadStates();
      loadTasks();
      loadTaskStates();
    }
  }, [token]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Eliminar este estado?")) return;
    try {
      await deleteState(token!, id);
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      await createState(token!, { Name: newName });
      setNewName("");
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleEdit = (state: State) => {
    setEditingId(state.Id);
    setEditingName(state.Name);
  };

  const handleUpdate = async () => {
    if (!editingName.trim() || editingId === null) return;
    try {
      await updateState(token!, editingId, { Name: editingName });
      setEditingId(null);
      setEditingName("");
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm("¿Eliminar esta tarea?")) return;
    try {
      await deleteTask(token!, id);
      loadTasks();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleCreateTask = async () => {
    if (!newTaskTitle.trim() || newTaskStateId === 0) return;
    try {
      await createTask(token!, {
        Title: newTaskTitle,
        Description: newTaskDescription,
        StateId: newTaskStateId
      });
      setNewTaskTitle("");
      setNewTaskDescription("");
      loadTasks();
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
      loadTasks();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <p>Bienvenido, {username}</p>
      <button onClick={logout}>Cerrar sesión</button>

      <h3>Estados</h3>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <>
        <StateTable 
          states={states} 
          onDelete={handleDelete} 
          onEdit={handleEdit}
          editingId={editingId}
          editingName={editingName}
          onEditingNameChange={setEditingName}
          onSaveEdit={handleUpdate}
          onCancelEdit={() => { setEditingId(null); setEditingName(""); }}
        />

        <div style={{ marginTop: "20px" }}>
          <input
            type="text"
            placeholder="Nuevo estado"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button onClick={handleCreate}>Crear</button>
        </div>
        </>
      )}

      <h3>Tareas</h3>
      {loadingTasks ? (
        <p>Cargando tareas...</p>
      ) : taskError ? (
        <p>Error: {taskError}</p>
      ) : (
        <>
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
        />

        <div style={{ marginTop: "20px" }}>
          <input
            type="text"
            placeholder="Título de la tarea"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <textarea
            placeholder="Descripción"
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
          />
          <select
            value={newTaskStateId}
            onChange={(e) => setNewTaskStateId(Number(e.target.value))}
          >
            {taskStates.map((s) => (
              <option key={s.Id} value={s.Id}>
                {s.Name}
              </option>
            ))}
          </select>
          <button onClick={handleCreateTask}>Crear Tarea</button>
        </div>
        </>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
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

  // Form hooks
  const stateForm = useForm<{ name: string }>({
    defaultValues: { name: "" }
  });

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

  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskStates, setTaskStates] = useState<{ Id: number; Name: string }[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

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
      if (data.length > 0) {
        taskForm.setValue("stateId", data[0].Id);
      }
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

  const handleCreate = async (data: { name: string }) => {
    try {
      await createState(token!, { Name: data.name });
      stateForm.reset();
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

  const handleCreateTask = async (data: { title: string; description: string; stateId: number }) => {
    try {
      await createTask(token!, {
        Title: data.title,
        Description: data.description,
        StateId: data.stateId
      });
      taskForm.reset();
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
          <form onSubmit={stateForm.handleSubmit(handleCreate)}>
            <input
              type="text"
              placeholder="Nuevo estado"
              {...stateForm.register("name", {
                required: "El nombre del estado es requerido",
                minLength: {
                  value: 2,
                  message: "El nombre debe tener al menos 2 caracteres"
                },
                maxLength: {
                  value: 50,
                  message: "El nombre no puede exceder 50 caracteres"
                }
              })}
            />
            {stateForm.formState.errors.name && (
              <p style={{ color: "red", fontSize: "12px" }}>
                {stateForm.formState.errors.name.message}
              </p>
            )}
            <button type="submit" disabled={stateForm.formState.isSubmitting}>
              {stateForm.formState.isSubmitting ? "Creando..." : "Crear"}
            </button>
          </form>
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
          <form onSubmit={taskForm.handleSubmit(handleCreateTask)}>
            <div style={{ marginBottom: "10px" }}>
              <input
                type="text"
                placeholder="Título de la tarea"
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
                <p style={{ color: "red", fontSize: "12px" }}>
                  {taskForm.formState.errors.title.message}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "10px" }}>
              <textarea
                placeholder="Descripción (opcional)"
                {...taskForm.register("description", {
                  maxLength: {
                    value: 500,
                    message: "La descripción no puede exceder 500 caracteres"
                  }
                })}
              />
              {taskForm.formState.errors.description && (
                <p style={{ color: "red", fontSize: "12px" }}>
                  {taskForm.formState.errors.description.message}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "10px" }}>
              <select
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
                <p style={{ color: "red", fontSize: "12px" }}>
                  {taskForm.formState.errors.stateId.message}
                </p>
              )}
            </div>

            <button type="submit" disabled={taskForm.formState.isSubmitting}>
              {taskForm.formState.isSubmitting ? "Creando..." : "Crear Tarea"}
            </button>
          </form>
        </div>
        </>
      )}
    </div>
  );
}

export interface Task {
  Id: number;
  Title: string;
  Description?: string;
  StateId: number;
  StateName?: string;
  CreatedAt: string;
  UpdatedAt?: string;
}

export interface CreateTaskDto {
  Title: string;
  Description?: string;
  StateId: number;
}

export interface UpdateTaskDto {
  Title?: string;
  Description?: string;
  StateId?: number;
}

export interface TaskFilterDto {
  StateId?: number;
  FromDate?: string; // ISO date string
  ToDate?: string; // ISO date string
  Page?: number;
  PageSize?: number;
}

export interface PagedResult<T> {
  Items: T[];
  TotalCount: number;
  TotalItems: number;
  Page: number;
  PageSize: number;
  TotalPages: number;
}

const API_URL = "https://localhost:7147/api/Tasks";

export async function fetchTasks(token: string, filter?: TaskFilterDto): Promise<PagedResult<Task>> {
  const params = new URLSearchParams();
  if (filter?.StateId !== undefined && filter.StateId !== null) params.append('StateId', filter.StateId.toString());
  if (filter?.FromDate) params.append('FromDate', filter.FromDate);
  if (filter?.ToDate) params.append('ToDate', filter.ToDate);
  if (filter?.Page !== undefined && filter.Page !== null) params.append('Page', filter.Page.toString());
  if (filter?.PageSize !== undefined && filter.PageSize !== null) params.append('PageSize', filter.PageSize.toString());

  const url = params.toString() ? `${API_URL}?${params.toString()}` : API_URL;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Error al obtener las tareas");
  return res.json();
}

export async function fetchTaskById(token: string, id: number): Promise<Task> {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Tarea no encontrada");
  return res.json();
}

export async function createTask(token: string, task: CreateTaskDto): Promise<Task> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(task)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.errorMessage || "Error al crear la tarea");
  }
  return res.json();
}

export async function updateTask(token: string, id: number, task: UpdateTaskDto): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(task)
  });
  if (!res.ok) {
    if (res.status === 404) throw new Error("Tarea no encontrada");
    throw new Error("Error al actualizar la tarea");
  }
  return true;
}

export async function deleteTask(token: string, id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.errorMessage || "Error al eliminar la tarea");
  }
  return true;
}

export async function fetchTaskStates(token: string): Promise<{ Id: number; Name: string }[]> {
  const res = await fetch(`${API_URL}/states`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Error al obtener los estados de tareas");
  return res.json();
}
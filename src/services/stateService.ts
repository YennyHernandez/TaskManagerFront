const API_URL = "https://localhost:7147/api/States";

export async function fetchStates(token) {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Error al obtener los estados");
  return res.json(); 
}

export async function fetchStateById(token, id) {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Estado no encontrado");
  return res.json();
}

export async function createState(token, state) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(state)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.errorMessage || "Error al crear el estado");
  }
  return res.json();
}

export async function updateState(token, id, state) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(state)
  });
  if (!res.ok) {
    if (res.status === 404) throw new Error("Estado no encontrado");
    throw new Error("Error al actualizar el estado");
  }
  return true;
}

export async function deleteState(token, id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.errorMessage || "Error al eliminar el estado");
  }
  return true;
}

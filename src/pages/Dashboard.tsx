import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { StateTable } from "../components/StateTable";
import type { State } from "../components/StateTable";
import { fetchStates, createState, updateState, deleteState } from "../services/stateService.ts";

export function Dashboard() {
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>; // or handle null
  const { username, token, logout } = auth;

  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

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

  useEffect(() => {
    if (token) loadStates();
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
          <StateTable states={states} onDelete={handleDelete} onEdit={handleEdit} />

          <div style={{ marginTop: "20px" }}>
            {editingId ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                />
                <button onClick={handleUpdate}>Actualizar</button>
                <button onClick={() => setEditingId(null)}>Cancelar</button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Nuevo estado"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <button onClick={handleCreate}>Crear</button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

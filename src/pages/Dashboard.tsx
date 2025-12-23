import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { StateTable } from "../components/StateTable";
import { fetchStates, createState, updateState, deleteState } from "../services/stateService.ts";

export function Dashboard() {
  const { username, token, logout } = useAuth();

  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const loadStates = async () => {
    setLoading(true);
    try {
      const data = await fetchStates(token);
      setStates(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadStates();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este estado?")) return;
    try {
      await deleteState(token, id);
      loadStates();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      await createState(token, { Name: newName });
      setNewName("");
      loadStates();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (state) => {
    setEditingId(state.id);
    setEditingName(state.nombre);
  };

  const handleUpdate = async () => {
    if (!editingName.trim()) return;
    try {
      await updateState(token, editingId, { nombre: editingName });
      setEditingId(null);
      setEditingName("");
      loadStates();
    } catch (err) {
      alert(err.message);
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

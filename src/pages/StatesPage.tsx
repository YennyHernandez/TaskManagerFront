import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { StateTable } from "../components/StateTable";
import type { State } from "../components/StateTable";
import { fetchStates, createState, updateState, deleteState } from "../services/stateService.ts";

export function StatesPage() {
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>;
  const { username, token, logout } = auth;

  // Form hooks
  const stateForm = useForm<{ name: string }>({
    defaultValues: { name: "" }
  });

  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    if (token) {
      loadStates();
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestión de Estados</h1>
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

        {/* States Section */}
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Estados de Tareas</h2>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">Error: {error}</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto mb-6">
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
              </div>

              <div className="border-t pt-6">
                <form onSubmit={stateForm.handleSubmit(handleCreate)} className="max-w-md">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Nuevo estado"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                        <p className="mt-1 text-sm text-red-600">
                          {stateForm.formState.errors.name.message}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={stateForm.formState.isSubmitting}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-md transition-colors duration-200"
                    >
                      {stateForm.formState.isSubmitting ? "Creando..." : "Crear"}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
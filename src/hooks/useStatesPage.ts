import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { fetchStates, createState, updateState, deleteState } from "../services/stateService";

export interface State {
  Id: number;
  Name: string;
}

export const useStatesPage = () => {
  const auth = useAuth();
  if (!auth) throw new Error("Auth context not found");
  const { token } = auth;

  // Form hooks
  const stateForm = useForm<{
    name: string;
  }>({
    defaultValues: {
      name: ""
    }
  });

  // States state
  const [states, setStates] = useState<State[]>([]);
  const [loadingStates, setLoadingStates] = useState(false);
  const [stateError, setStateError] = useState<string | null>(null);

  // Editing state
  const [editingStateId, setEditingStateId] = useState<number | null>(null);
  const [editingStateName, setEditingStateName] = useState("");

  const loadStates = async () => {
    if (!token) return;
    setLoadingStates(true);
    try {
      const data = await fetchStates(token);
      setStates(data);
    } catch (err) {
      setStateError((err as Error).message);
    } finally {
      setLoadingStates(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadStates();
    }
  }, [token]);

  const handleDeleteState = async (id: number) => {
    if (!window.confirm("¿Eliminar este estado?")) return;
    try {
      await deleteState(token!, id);
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleCreateState = async (data: { name: string }) => {
    try {
      await createState(token!, { Name: data.name });
      stateForm.reset();
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleEditState = (state: State) => {
    setEditingStateId(state.Id);
    setEditingStateName(state.Name);
  };

  const handleUpdateState = async () => {
    if (!editingStateName.trim() || editingStateId === null) return;
    try {
      await updateState(token!, editingStateId, { Name: editingStateName });
      setEditingStateId(null);
      setEditingStateName("");
      loadStates();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return {
    // Forms
    stateForm,

    // State
    states,
    loadingStates,
    stateError,
    editingStateId,
    editingStateName,

    // Actions
    handleDeleteState,
    handleCreateState,
    handleEditState,
    handleUpdateState,
    setEditingStateName,
    setEditingStateId: setEditingStateId,
  };
};
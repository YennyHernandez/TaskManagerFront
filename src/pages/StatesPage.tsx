import { StateTable } from "../components/StateTable";
import { useStatesPage } from "../hooks/useStatesPage";

export function StatesPage() {
  const {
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
    setEditingStateId,
  } = useStatesPage();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tu lista de estados de tareas</h1>
            </div>
          </div>
        </div>

        {/* States Section */}
        <div className="bg-white shadow-sm rounded-lg p-6">
          {loadingStates ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : stateError ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">Error: {stateError}</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto mb-6">
                <StateTable
                  states={states}
                  onDelete={handleDeleteState}
                  onEdit={handleEditState}
                  editingId={editingStateId}
                  editingName={editingStateName}
                  onEditingNameChange={setEditingStateName}
                  onSaveEdit={handleUpdateState}
                  onCancelEdit={() => { setEditingStateId(null); setEditingStateName(""); }}
                />
              </div>

              <div className="border-t pt-6">
                <form onSubmit={stateForm.handleSubmit(handleCreateState)} className="max-w-md">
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
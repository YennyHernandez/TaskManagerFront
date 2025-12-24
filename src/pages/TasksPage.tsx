import { TaskTable } from "../components/TaskTable";
import { useTasksPage } from "../hooks/useTasksPage";

export function TasksPage() {
  const { forms, data, editing, handlers } = useTasksPage();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tu lista de tareas</h1>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg p-6">
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Filtros y Búsqueda</h3>
            <form onSubmit={forms.filterForm.handleSubmit(handlers.handleFilter)} className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Buscar por título
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar tareas..."
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    {...forms.filterForm.register("searchTitle")}
                    onChange={(e) => {
                      forms.filterForm.setValue("searchTitle", e.target.value);
                      handlers.setSearchTitle(e.target.value);
                    }}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  {data.searchTitle && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => {
                          handlers.setSearchTitle("");
                          forms.filterForm.setValue("searchTitle", "");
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
                {data.searchTitle && (
                  <p className="mt-1 text-sm text-blue-600">
                    Buscando: "{data.searchTitle}" ({data.tasks.length} resultados)
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  {...forms.filterForm.register("stateId")}
                >
                  <option value={0}>Todos los estados</option>
                  {data.taskStates.map((s) => (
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
                  {...forms.filterForm.register("fromDate")}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hasta
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  {...forms.filterForm.register("toDate")}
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
                  onClick={handlers.handleClearFilters}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
                >
                  Limpiar
                </button>
              </div>
            </form>
          </div>

          {data.loadingTasks ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : data.taskError ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">Error: {data.taskError}</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto mb-6">
                <TaskTable
                  tasks={data.tasks}
                  states={data.taskStates}
                  onDelete={handlers.handleDeleteTask}
                  onEdit={handlers.handleEditTask}
                  editingId={editing.editingTaskId}
                  editingTitle={editing.editingTaskTitle}
                  editingDescription={editing.editingTaskDescription}
                  editingStateId={editing.editingTaskStateId}
                  onEditingTitleChange={handlers.setEditingTaskTitle}
                  onEditingDescriptionChange={handlers.setEditingTaskDescription}
                  onEditingStateIdChange={handlers.setEditingTaskStateId}
                  onSaveEdit={handlers.handleUpdateTask}
                  onCancelEdit={() => {
                    handlers.setEditingTaskId(null);
                    handlers.setEditingTaskTitle("");
                    handlers.setEditingTaskDescription("");
                  }}
                  currentPage={data.currentPage}
                  totalCount={data.totalCount}
                  totalPages={data.totalPages}
                  pageSize={data.pageSize}
                  onPageChange={handlers.handlePageChange}
                  onPageSizeChange={handlers.handlePageSizeChange}
                  sortField={data.sortField}
                  sortDirection={data.sortDirection}
                  onSort={handlers.handleSort}
                />
              </div>

              <div className="border-t pt-6 mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Crear Nueva Tarea</h3>
                <form onSubmit={forms.taskForm.handleSubmit(handlers.handleCreateTask)} className="max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Título *
                      </label>
                      <input
                        type="text"
                        placeholder="Título de la tarea"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        {...forms.taskForm.register("title", {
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
                      {forms.taskForm.formState.errors.title && (
                        <p className="mt-1 text-sm text-red-600">
                          {forms.taskForm.formState.errors.title.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estado *
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        {...forms.taskForm.register("stateId", {
                          required: "Debe seleccionar un estado",
                          min: {
                            value: 1,
                            message: "Debe seleccionar un estado válido"
                          }
                        })}
                      >
                        <option value={0}>Seleccionar estado</option>
                        {data.taskStates.map((s) => (
                          <option key={s.Id} value={s.Id}>
                            {s.Name}
                          </option>
                        ))}
                      </select>
                      {forms.taskForm.formState.errors.stateId && (
                        <p className="mt-1 text-sm text-red-600">
                          {forms.taskForm.formState.errors.stateId.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripción *
                    </label>
                    <textarea
                      placeholder="Descripción de la tarea"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      {...forms.taskForm.register("description", {
                          required: "La descripción es requerida",
                        maxLength: {
                          value: 500,
                          message: "La descripción no puede exceder 500 caracteres"
                        }
                      })}
                    />
                    {forms.taskForm.formState.errors.description && (
                      <p className="mt-1 text-sm text-red-600">
                        {forms.taskForm.formState.errors.description.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={forms.taskForm.formState.isSubmitting}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-2 rounded-md transition-colors duration-200"
                  >
                    {forms.taskForm.formState.isSubmitting ? "Creando..." : "Crear Tarea"}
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
import React from "react";

export interface Task {
  Id: number;
  Title: string;
  Description?: string;
  StateId: number;
  StateName?: string;
  CreatedAt: string;
  UpdatedAt?: string;
}

interface TaskTableProps {
  tasks: Task[];
  states: { Id: number; Name: string }[];
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
  editingId: number | null;
  editingTitle: string;
  editingDescription: string;
  editingStateId: number;
  onEditingTitleChange: (title: string) => void;
  onEditingDescriptionChange: (description: string) => void;
  onEditingStateIdChange: (stateId: number) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  states,
  onDelete,
  onEdit,
  editingId,
  editingTitle,
  editingDescription,
  editingStateId,
  onEditingTitleChange,
  onEditingDescriptionChange,
  onEditingStateIdChange,
  onSaveEdit,
  onCancelEdit
}) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay tareas para mostrar
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Título
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Descripción
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Creado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actualizado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tasks.map((t) => (
            <tr key={t.Id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {t.Id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {t.Id === editingId ? (
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => onEditingTitleChange(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <div className="text-sm text-gray-900">{t.Title}</div>
                )}
              </td>
              <td className="px-6 py-4">
                {t.Id === editingId ? (
                  <textarea
                    value={editingDescription}
                    onChange={(e) => onEditingDescriptionChange(e.target.value)}
                    rows={2}
                    className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <div className="text-sm text-gray-900 max-w-xs truncate">
                    {t.Description || "Sin descripción"}
                  </div>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {t.Id === editingId ? (
                  <select
                    value={editingStateId}
                    onChange={(e) => onEditingStateIdChange(Number(e.target.value))}
                    className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {states.map((s) => (
                      <option key={s.Id} value={s.Id}>
                        {s.Name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    t.StateName?.toLowerCase().includes('complet') 
                      ? 'bg-green-100 text-green-800'
                      : t.StateName?.toLowerCase().includes('progres')
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {t.StateName || `Estado ${t.StateId}`}
                  </span>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(t.CreatedAt).toLocaleDateString('es-ES')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {t.UpdatedAt ? new Date(t.UpdatedAt).toLocaleDateString('es-ES') : '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {t.Id === editingId ? (
                  <div className="flex gap-2">
                    <button
                      onClick={onSaveEdit}
                      className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md transition-colors duration-200"
                    >
                      Guardar
                    </button>
                    <button
                      onClick={onCancelEdit}
                      className="text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-3 py-1 rounded-md transition-colors duration-200"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(t)}
                      className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-md transition-colors duration-200"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => onDelete(t.Id)}
                      className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors duration-200"
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
import React from "react";

export interface State {
  Id: number;
  Name: string;
}

interface StateTableProps {
  states: State[];
  onDelete: (id: number) => void;
  onEdit: (state: State) => void;
  editingId: number | null;
  editingName: string;
  onEditingNameChange: (name: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
}

export const StateTable: React.FC<StateTableProps> = ({
  states,
  onDelete,
  onEdit,
  editingId,
  editingName,
  onEditingNameChange,
  onSaveEdit,
  onCancelEdit
}) => {
  if (states.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay estados para mostrar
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
              Nombre
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {states.map((s) => (
            <tr key={s.Id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {s.Id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {s.Id === editingId ? (
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => onEditingNameChange(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <div className="text-sm text-gray-900">{s.Name}</div>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {s.Id === editingId ? (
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
                      onClick={() => onEdit(s)}
                      className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-md transition-colors duration-200"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => onDelete(s.Id)}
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

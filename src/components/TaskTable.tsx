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
  // Pagination props
  currentPage: number;
  totalCount: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  // Sorting props
  sortField: string;
  sortDirection: 'asc' | 'desc';
  onSort: (field: string) => void;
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
  onCancelEdit,
  // Pagination props
  currentPage,
  totalCount,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  // Sorting props
  sortField,
  sortDirection,
  onSort
}) => {
  const renderSortIcon = (field: string) => {
    if (sortField !== field) {
      return <span className="ml-1 text-gray-400">↕</span>;
    }
    return sortDirection === 'asc' 
      ? <span className="ml-1 text-blue-600">↑</span> 
      : <span className="ml-1 text-blue-600">↓</span>;
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th 
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => onSort('Id')}
            >
              ID {renderSortIcon('Id')}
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
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                No hay tareas para mostrar
              </td>
            </tr>
          ) : (
            tasks.map((t) => (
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
            ))
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-t border-gray-200">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="pageSize" className="text-sm text-gray-700">
              Mostrar:
            </label>
            <select
              id="pageSize"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value={2}>2</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-700">por página</span>
          </div>

          <div className="text-sm text-gray-700">
            {totalCount === 0
              ? "Mostrando 0 de 0 resultados"
              : `Mostrando ${Math.min((currentPage - 1) * pageSize + 1, totalCount)} a ${Math.min(currentPage * pageSize, totalCount)} de ${totalCount} resultados`
            }
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            Anterior
          </button>

          <div className="flex items-center gap-1">
            {Array.from(
              { length: totalPages },
              (_, i) => i + 1
            )
              .filter((page) => {
                return (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                );
              })
              .map((page, index, array) => (
                <React.Fragment key={page}>
                  {index > 0 && array[index - 1] !== page - 1 && (
                    <span className="px-2 text-gray-400">...</span>
                  )}
                  <button
                    onClick={() => onPageChange(page)}
                    className={`px-3 py-1 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      page === currentPage
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                </React.Fragment>
              ))}
          </div>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};
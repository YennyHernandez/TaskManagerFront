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
  return (
    <table border={1} cellPadding={5}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Título</th>
          <th>Descripción</th>
          <th>Estado</th>
          <th>Creado</th>
          <th>Actualizado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t.Id}>
            <td>{t.Id}</td>
            <td>
              {t.Id === editingId ? (
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => onEditingTitleChange(e.target.value)}
                />
              ) : (
                t.Title
              )}
            </td>
            <td>
              {t.Id === editingId ? (
                <textarea
                  value={editingDescription}
                  onChange={(e) => onEditingDescriptionChange(e.target.value)}
                />
              ) : (
                t.Description || ""
              )}
            </td>
            <td>
              {t.Id === editingId ? (
                <select
                  value={editingStateId}
                  onChange={(e) => onEditingStateIdChange(Number(e.target.value))}
                >
                  {states.map((s) => (
                    <option key={s.Id} value={s.Id}>
                      {s.Name}
                    </option>
                  ))}
                </select>
              ) : (
                t.StateName || `Estado ${t.StateId}`
              )}
            </td>
            <td>{new Date(t.CreatedAt).toLocaleDateString()}</td>
            <td>{t.UpdatedAt ? new Date(t.UpdatedAt).toLocaleDateString() : ""}</td>
            <td>
              {t.Id === editingId ? (
                <>
                  <button onClick={onSaveEdit}>Guardar</button>
                  <button onClick={onCancelEdit}>Cancelar</button>
                </>
              ) : (
                <>
                  <button onClick={() => onEdit(t)}>Editar</button>
                  <button onClick={() => onDelete(t.Id)}>Eliminar</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
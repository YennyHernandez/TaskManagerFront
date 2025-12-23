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

export const StateTable: React.FC<StateTableProps> = ({ states, onDelete, onEdit, editingId, editingName, onEditingNameChange, onSaveEdit, onCancelEdit }) => {
  return (
    <table border={1} cellPadding={5}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {states.map((s) => (
          <tr key={s.Id}>
            <td>{s.Id}</td>
            <td>
              {s.Id === editingId ? (
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => onEditingNameChange(e.target.value)}
                />
              ) : (
                s.Name
              )}
            </td>
            <td>
              {s.Id === editingId ? (
                <>
                  <button onClick={onSaveEdit}>Guardar</button>
                  <button onClick={onCancelEdit}>Cancelar</button>
                </>
              ) : (
                <>
                  <button onClick={() => onEdit(s)}>Editar</button>
                  <button onClick={() => onDelete(s.Id)}>Eliminar</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

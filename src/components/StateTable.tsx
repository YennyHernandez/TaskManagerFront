import React from "react";

export interface State {
  Id: number;
  Name: string;
}

interface StateTableProps {
  states: State[];
  onDelete: (id: number) => void;
  onEdit: (state: State) => void;
}

export const StateTable: React.FC<StateTableProps> = ({ states, onDelete, onEdit }) => {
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
            <td>{s.Name}</td>
            <td>
              <button onClick={() => onEdit(s)}>Editar</button>
              <button onClick={() => onDelete(s.Id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

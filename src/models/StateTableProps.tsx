import type { State } from "./State";

export interface StateTableProps {
  states: State[];
  onDelete: (id: number) => void;
  onEdit: (state: State) => void;
  editingId: number | null;
  editingName: string;
  onEditingNameChange: (name: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
}

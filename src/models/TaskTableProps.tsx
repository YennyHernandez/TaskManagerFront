import type { Task } from "./Task";

export interface TaskTableProps {
  tasks: Task[];
  states: { Id: number; Name: string; }[];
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
  currentPage: number;
  totalCount: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  sortField: string;
  sortDirection: 'asc' | 'desc';
  onSort: (field: string) => void;
}

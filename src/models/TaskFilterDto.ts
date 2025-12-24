export interface Task {
  Id: number;
  Title: string;
  Description?: string;
  StateId: number;
  StateName?: string;
  CreatedAt: string;
  UpdatedAt?: string;
}

export interface CreateTaskDto {
  Title: string;
  Description?: string;
  StateId: number;
}

export interface UpdateTaskDto {
  Title?: string;
  Description?: string;
  StateId?: number;
}

export interface TaskFilterDto {
  StateId?: number;
  FromDate?: string; // ISO date string
  ToDate?: string; // ISO date string
  Page?: number;
  PageSize?: number;
}

export interface PagedResult<T> {
  Items: T[];
  TotalCount: number;
  TotalItems: number;
  Page: number;
  PageSize: number;
  TotalPages: number;
}

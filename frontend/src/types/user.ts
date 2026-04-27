export interface User {
  id: string;
  username: string;
  phone: string;
  full_name: string | null;
  employee_id: string | null;
  role: string;
}

export interface PageMeta {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PageDto<T> {
  data: T[];
  meta: PageMeta;
}

export interface IPaginationOptions {
  page?: number;
  limit?: number;
  search?: string;
  searchableFields?: string[];
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}
export interface IPaginatedResult<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

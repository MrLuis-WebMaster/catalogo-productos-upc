import type { Product } from "@/modules/catalog/domain/product";

export const PAGE_SIZES = [10, 25, 50, 100] as const;

export type PageSize = (typeof PAGE_SIZES)[number];

export type ProductSortKey = "upcDescription" | "upcCode" | "categoryCode" | "subCategoryCode" | "dateAdded" | "updatedDate";

export type SortDirection = "asc" | "desc";

export type ProductListQuery = {
  search: string;
  categoryCode: string;
  subCategoryCode: string;
  sortKey: ProductSortKey | null;
  sortDirection: SortDirection;
  page: number;
  pageSize: PageSize;
};

export type ProductPage = {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

export function defaultSortDirection(key: ProductSortKey): SortDirection {
  return key === "dateAdded" || key === "updatedDate" ? "desc" : "asc";
}

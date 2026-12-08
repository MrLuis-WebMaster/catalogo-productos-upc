import { DomainError } from "../../../shared/domain-error";
import type { ProductView } from "../application/ports/product-store";
import { catalogDateRank } from "./catalog-date";

export const PAGE_SIZES = [10, 25, 50, 100] as const;

export type PageSize = (typeof PAGE_SIZES)[number];

export type ProductSortKey = "upcDescription" | "upcCode" | "categoryCode" | "subCategoryCode" | "dateAdded" | "updatedDate";

export type SortDirection = "asc" | "desc";

const SORT_KEYS = new Set<ProductSortKey>([
  "upcDescription",
  "upcCode",
  "categoryCode",
  "subCategoryCode",
  "dateAdded",
  "updatedDate",
]);

const DATE_KEYS = new Set<ProductSortKey>(["dateAdded", "updatedDate"]);

export type RawProductListQuery = {
  search: string;
  categoryCode: string;
  subCategoryCode: string;
  sort: string;
  direction: string;
  page: string;
  pageSize: string;
};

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
  items: ProductView[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

export function readProductListQuery(raw: RawProductListQuery): ProductListQuery {
  return {
    search: raw.search.trim(),
    categoryCode: raw.categoryCode.trim(),
    subCategoryCode: raw.subCategoryCode.trim(),
    sortKey: readSort(raw.sort),
    sortDirection: readDirection(raw.direction),
    page: readPage(raw.page),
    pageSize: readPageSize(raw.pageSize),
  };
}

export function pageProducts(products: ProductView[], query: ProductListQuery): ProductPage {
  const search = query.search.toLocaleLowerCase("es");
  const filtered = products.filter((product) => {
    if (query.categoryCode && product.categoryCode !== query.categoryCode) return false;
    if (query.subCategoryCode && product.subCategoryCode !== query.subCategoryCode) return false;
    if (!search) return true;
    return [product.upcDescription, product.upcCode, product.categoryCode, product.subCategoryCode]
      .join(" ")
      .toLocaleLowerCase("es")
      .includes(search);
  });
  const ordered = query.sortKey
    ? [...filtered].sort((left, right) => compare(left, right, query.sortKey!, query.sortDirection))
    : filtered;
  const pageCount = Math.max(1, Math.ceil(ordered.length / query.pageSize));
  const page = Math.min(query.page, pageCount);
  const start = (page - 1) * query.pageSize;
  return {
    items: ordered.slice(start, start + query.pageSize),
    total: ordered.length,
    page,
    pageSize: query.pageSize,
    pageCount,
  };
}

function readPage(value: string): number {
  if (value.trim() === "") return 1;
  const page = Number(value);
  if (!Number.isInteger(page) || page < 1) {
    throw new DomainError("page no es válido", "REQUIRED");
  }
  return page;
}

function readPageSize(value: string): PageSize {
  if (value.trim() === "") return 25;
  const size = Number(value);
  if (!PAGE_SIZES.includes(size as PageSize)) {
    throw new DomainError("pageSize no es válido", "REQUIRED");
  }
  return size as PageSize;
}

function readSort(value: string): ProductSortKey | null {
  const sort = value.trim();
  if (sort === "") return null;
  if (!SORT_KEYS.has(sort as ProductSortKey)) {
    throw new DomainError("sort no es válido", "REQUIRED");
  }
  return sort as ProductSortKey;
}

function readDirection(value: string): SortDirection {
  const direction = value.trim();
  if (direction === "" || direction === "asc") return "asc";
  if (direction === "desc") return "desc";
  throw new DomainError("direction no es válido", "REQUIRED");
}

function compare(left: ProductView, right: ProductView, key: ProductSortKey, direction: SortDirection): number {
  if (DATE_KEYS.has(key)) {
    return compareDates(left[key], right[key], direction);
  }
  const sign = direction === "asc" ? 1 : -1;
  return left[key].localeCompare(right[key], "es", { sensitivity: "base", numeric: true }) * sign;
}

function compareDates(left: string, right: string, direction: SortDirection): number {
  const rankedLeft = catalogDateRank(left);
  const rankedRight = catalogDateRank(right);
  if (rankedLeft === null && rankedRight === null) return 0;
  if (rankedLeft === null) return 1;
  if (rankedRight === null) return -1;
  return direction === "asc" ? rankedLeft - rankedRight : rankedRight - rankedLeft;
}

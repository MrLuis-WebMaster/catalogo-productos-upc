"use client";

import { useCallback, useEffect, useState } from "react";
import { loadProductPage } from "@/modules/catalog/application/use-cases/load-product-page";
import { httpCatalog } from "@/modules/catalog/infrastructure/adapters/http/catalog-client";
import {
  defaultSortDirection,
  type PageSize,
  type ProductListQuery,
  type ProductPage,
  type ProductSortKey,
} from "@/modules/catalog/domain/product-page";

const initialQuery: ProductListQuery = {
  search: "",
  categoryCode: "",
  subCategoryCode: "",
  sortKey: null,
  sortDirection: "asc",
  page: 1,
  pageSize: 25,
};

const emptyPage: ProductPage = { items: [], total: 0, page: 1, pageSize: 25, pageCount: 1 };

export function useProductQuery(seed?: { search?: string; categoryCode?: string }) {
  const [query, setQuery] = useState<ProductListQuery>({
    ...initialQuery,
    search: seed?.search ?? "",
    categoryCode: seed?.categoryCode ?? "",
  });
  const [result, setResult] = useState<ProductPage>(emptyPage);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const page = await loadProductPage(httpCatalog, query);
      setResult(page);
      setError("");
      if (page.page !== query.page) {
        setQuery((current) => ({ ...current, page: page.page }));
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo cargar");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    void reload();
  }, [reload]);

  function toggleSort(key: ProductSortKey) {
    setQuery((current) => {
      if (current.sortKey !== key) {
        return { ...current, sortKey: key, sortDirection: defaultSortDirection(key), page: 1 };
      }
      return { ...current, sortDirection: current.sortDirection === "asc" ? "desc" : "asc", page: 1 };
    });
  }

  return {
    query,
    result,
    loading,
    error,
    filtering: Boolean(query.search.trim() || query.categoryCode || query.subCategoryCode),
    reload,
    setSearch: (search: string) => setQuery((current) => ({ ...current, search, page: 1 })),
    setCategory: (categoryCode: string) => setQuery((current) => ({ ...current, categoryCode, subCategoryCode: "", page: 1 })),
    setSubcategory: (subCategoryCode: string) => setQuery((current) => ({ ...current, subCategoryCode, page: 1 })),
    setPageSize: (pageSize: PageSize) => setQuery((current) => ({ ...current, pageSize, page: 1 })),
    setPage: (page: number) => setQuery((current) => ({ ...current, page })),
    toggleSort,
  };
}

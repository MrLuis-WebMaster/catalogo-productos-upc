"use client";

import { useEffect, useState } from "react";
import { loadCatalog } from "@/modules/catalog/application/use-cases/load-catalog";
import { loadProductPage } from "@/modules/catalog/application/use-cases/load-product-page";
import { catalogHome, type CatalogHome } from "@/modules/catalog/domain/catalog-home";
import type { ProductListQuery } from "@/modules/catalog/domain/product-page";
import { httpCatalog } from "@/modules/catalog/infrastructure/adapters/http/catalog-client";
import { useSession } from "@/shared/infrastructure/session/use-session";

const blank: ProductListQuery = {
  search: "",
  categoryCode: "",
  subCategoryCode: "",
  sortKey: null,
  sortDirection: "asc",
  page: 1,
  pageSize: 10,
};

export function useDashboard() {
  const { role, ready, signOut, canMaintain } = useSession();
  const [snapshot, setSnapshot] = useState<CatalogHome | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    let active = true;
    setLoading(true);
    loadHome()
      .then((home) => {
        if (!active) return;
        setSnapshot(home);
        setError("");
      })
      .catch((caught) => {
        if (!active) return;
        setError(caught instanceof Error ? caught.message : "No se pudo cargar");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [ready]);

  return { role, signOut, canMaintain, snapshot, loading: !ready || loading, error };
}

async function loadHome(): Promise<CatalogHome> {
  const [catalog, recentPage, totalPage] = await Promise.all([
    loadCatalog(httpCatalog),
    loadProductPage(httpCatalog, { ...blank, sortKey: "updatedDate", sortDirection: "desc" }),
    loadProductPage(httpCatalog, blank),
  ]);
  const counts = await Promise.all(
    catalog.categories
      .filter((category) => category.code !== "")
      .map(async (category) => {
        const page = await loadProductPage(httpCatalog, { ...blank, categoryCode: category.code });
        return { code: category.code, total: page.total };
      }),
  );
  return catalogHome({
    productTotal: totalPage.total,
    categories: catalog.categories,
    subcategoryTotal: catalog.subcategories.length,
    recent: recentPage.items,
    counts,
  });
}

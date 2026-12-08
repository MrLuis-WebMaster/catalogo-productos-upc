import type { Product } from "@/modules/catalog/domain/product";

export type CategoryTally = { code: string; total: number };

export type CatalogHome = {
  productTotal: number;
  categoryTotal: number;
  subcategoryTotal: number;
  latest: Product | null;
  recent: Product[];
  categories: CategoryTally[];
};

export function catalogHome(input: {
  productTotal: number;
  categories: { code: string }[];
  subcategoryTotal: number;
  recent: Product[];
  counts: CategoryTally[];
}): CatalogHome {
  const categories = [...input.counts].sort(
    (left, right) => right.total - left.total || left.code.localeCompare(right.code, "es"),
  );
  return {
    productTotal: input.productTotal,
    categoryTotal: input.categories.filter((item) => item.code !== "").length,
    subcategoryTotal: input.subcategoryTotal,
    latest: input.recent[0] ?? null,
    recent: input.recent.slice(1, 5),
    categories,
  };
}

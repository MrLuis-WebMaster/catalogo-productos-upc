import type { CatalogReader, ProductRemover, ProductWriter } from "@/modules/catalog/application/ports/catalog-client";
import type { ProductListQuery } from "@/modules/catalog/domain/product-page";
import { api } from "@/shared/infrastructure/http/client";

function productQuery(query: ProductListQuery): string {
  const params = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.categoryCode) params.set("categoryCode", query.categoryCode);
  if (query.subCategoryCode) params.set("subCategoryCode", query.subCategoryCode);
  if (query.sortKey) {
    params.set("sort", query.sortKey);
    params.set("direction", query.sortDirection);
  }
  params.set("page", String(query.page));
  params.set("pageSize", String(query.pageSize));
  return `/products?${params.toString()}`;
}

export const httpCatalog: CatalogReader & ProductWriter & ProductRemover = {
  queryProducts: (query) => api(productQuery(query)),
  listCategories: () => api("/categories"),
  listSubcategories: (categoryCode) => api(`/categories/${encodeURIComponent(categoryCode)}/subcategories`),
  create: (body) => api("/products", { method: "POST", tokenInBody: true, body: JSON.stringify(body) }),
  update: (id, body) => api(`/products/${id}`, { method: "PUT", tokenInBody: true, body: JSON.stringify(body) }),
  delete: (id) => api(`/products/${id}/delete`, { tokenInBody: true, body: "{}" }),
};

import type { CatalogReader, ProductRemover, ProductWriter } from "@/modules/catalog/application/ports/catalog-client";
import { api } from "@/shared/infrastructure/http/client";

export const httpCatalog: CatalogReader & ProductWriter & ProductRemover = {
  listProducts: () => api("/products"),
  listCategories: () => api("/categories"),
  listSubcategories: (categoryCode) => api(`/categories/${encodeURIComponent(categoryCode)}/subcategories`),
  create: (body) => api("/products", { method: "POST", tokenInBody: true, body: JSON.stringify(body) }),
  update: (id, body) => api(`/products/${id}`, { method: "PUT", tokenInBody: true, body: JSON.stringify(body) }),
  delete: (id) => api(`/products/${id}/delete`, { tokenInBody: true, body: "{}" }),
};

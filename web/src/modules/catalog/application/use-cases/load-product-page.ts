import type { CatalogReader } from "@/modules/catalog/application/ports/catalog-client";
import type { ProductListQuery } from "@/modules/catalog/domain/product-page";

export function loadProductPage(reader: CatalogReader, query: ProductListQuery) {
  return reader.queryProducts(query);
}

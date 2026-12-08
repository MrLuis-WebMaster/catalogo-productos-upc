import type { ProductListQuery, ProductPage } from "@/modules/catalog/domain/product-page";
import type { Category, StampedProduct, Subcategory } from "@/modules/catalog/domain/product";

export type CatalogReader = {
  queryProducts(query: ProductListQuery): Promise<ProductPage>;
  listCategories(): Promise<Category[]>;
  listSubcategories(categoryCode: string): Promise<Subcategory[]>;
};

export type ProductWriter = {
  create(body: StampedProduct): Promise<void>;
  update(id: number, body: StampedProduct): Promise<void>;
};

export type ProductRemover = {
  delete(id: number): Promise<void>;
};

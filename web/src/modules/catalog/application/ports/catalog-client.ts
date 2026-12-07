import type { Category, Product, StampedProduct, Subcategory } from "@/modules/catalog/domain/product";

export type CatalogReader = {
  listProducts(): Promise<Product[]>;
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

import type { ProductStore, ProductView } from "../ports/product-store";

export class ListProducts {
  constructor(private readonly products: ProductStore) {}

  execute(): Promise<ProductView[]> {
    return this.products.list();
  }
}

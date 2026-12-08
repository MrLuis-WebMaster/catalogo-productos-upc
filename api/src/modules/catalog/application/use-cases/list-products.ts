import { pageProducts, readProductListQuery, type ProductPage, type RawProductListQuery } from "../../domain/product-list";
import type { ProductStore } from "../ports/product-store";

export class ListProducts {
  constructor(private readonly products: ProductStore) {}

  async execute(raw: RawProductListQuery): Promise<ProductPage> {
    const query = readProductListQuery(raw);
    const rows = await this.products.list();
    return pageProducts(rows, query);
  }
}

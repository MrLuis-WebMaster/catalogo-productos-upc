import type { ProductInput } from "../../domain/product-rules";
import { checkProduct } from "./check-product";
import type { CategoryStore } from "../ports/category-store";
import type { ProductStore, ProductView } from "../ports/product-store";

export class CreateProduct {
  constructor(
    private readonly products: ProductStore,
    private readonly categories: CategoryStore,
  ) {}

  async execute(input: ProductInput): Promise<ProductView> {
    await checkProduct(input, this.products, this.categories);
    return this.products.insert(input);
  }
}

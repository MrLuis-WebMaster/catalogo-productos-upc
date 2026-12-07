import { DomainError } from "../../../../shared/domain-error";
import type { ProductInput } from "../../domain/product-rules";
import { checkProduct } from "./check-product";
import type { CategoryStore } from "../ports/category-store";
import type { ProductStore, ProductView } from "../ports/product-store";

export class UpdateProduct {
  constructor(
    private readonly products: ProductStore,
    private readonly categories: CategoryStore,
  ) {}

  async execute(id: number, input: ProductInput): Promise<ProductView> {
    if (!(await this.products.findById(id))) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
    await checkProduct(input, this.products, this.categories, id);
    const updated = await this.products.update(id, input);
    if (!updated) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
    return updated;
  }
}

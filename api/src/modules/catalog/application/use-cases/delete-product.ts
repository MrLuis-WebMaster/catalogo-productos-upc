import { DomainError } from "../../../../shared/domain-error";
import type { ProductStore } from "../ports/product-store";

export class DeleteProduct {
  constructor(private readonly products: ProductStore) {}

  async execute(id: number): Promise<void> {
    if (!(await this.products.delete(id))) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
  }
}

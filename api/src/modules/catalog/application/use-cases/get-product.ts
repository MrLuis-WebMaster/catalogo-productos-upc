import { DomainError } from "../../../../shared/domain-error";
import type { ProductStore, ProductView } from "../ports/product-store";

export class GetProduct {
  constructor(private readonly products: ProductStore) {}

  async execute(id: number): Promise<ProductView> {
    const product = await this.products.findById(id);
    if (!product) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
    return product;
  }
}

import type { ProductInput } from "../../domain/product-rules";

export type ProductView = ProductInput & { id: number };

export interface ProductStore {
  list(): Promise<ProductView[]>;
  findById(id: number): Promise<ProductView | null>;
  findIdByUpc(upcCode: string): Promise<number | null>;
  insert(input: ProductInput): Promise<ProductView>;
  update(id: number, input: ProductInput): Promise<ProductView | null>;
  delete(id: number): Promise<boolean>;
}

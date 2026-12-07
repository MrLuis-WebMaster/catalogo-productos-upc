import { DomainError } from "../../../shared/domain-error";
import {
  assertCategoryMatch,
  assertProductInput,
  assertUniqueUpc,
  type ProductInput,
} from "../domain/product-rules";

export type ProductView = ProductInput & { id: number };

export interface ProductStore {
  list(): Promise<ProductView[]>;
  findById(id: number): Promise<ProductView | null>;
  findIdByUpc(upcCode: string): Promise<number | null>;
  insert(input: ProductInput): Promise<ProductView>;
  update(id: number, input: ProductInput): Promise<ProductView | null>;
  delete(id: number): Promise<boolean>;
}

export interface CategoryStore {
  list(): Promise<{ code: string }[]>;
  subcategoryBelongs(categoryCode: string, subCategoryCode: string): Promise<boolean>;
  listSubcategories(categoryCode: string): Promise<{ code: string; categoryCode: string }[]>;
}

async function guard(input: ProductInput, products: ProductStore, categories: CategoryStore, currentId?: number) {
  assertProductInput(input);
  assertUniqueUpc(await products.findIdByUpc(input.upcCode), currentId);
  assertCategoryMatch(await categories.subcategoryBelongs(input.categoryCode, input.subCategoryCode));
}

export class ListProducts {
  constructor(private readonly products: ProductStore) {}
  execute(): Promise<ProductView[]> {
    return this.products.list();
  }
}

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

export class CreateProduct {
  constructor(
    private readonly products: ProductStore,
    private readonly categories: CategoryStore,
  ) {}
  async execute(input: ProductInput): Promise<ProductView> {
    await guard(input, this.products, this.categories);
    return this.products.insert(input);
  }
}

export class UpdateProduct {
  constructor(
    private readonly products: ProductStore,
    private readonly categories: CategoryStore,
  ) {}
  async execute(id: number, input: ProductInput): Promise<ProductView> {
    if (!(await this.products.findById(id))) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
    await guard(input, this.products, this.categories, id);
    const updated = await this.products.update(id, input);
    if (!updated) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
    return updated;
  }
}

export class DeleteProduct {
  constructor(private readonly products: ProductStore) {}
  async execute(id: number): Promise<void> {
    if (!(await this.products.delete(id))) {
      throw new DomainError("El producto no existe", "NOT_FOUND");
    }
  }
}

export class ListCategories {
  constructor(private readonly categories: CategoryStore) {}
  execute(): Promise<{ code: string }[]> {
    return this.categories.list();
  }
}

export class ListSubcategories {
  constructor(private readonly categories: CategoryStore) {}
  execute(categoryCode: string) {
    return this.categories.listSubcategories(categoryCode);
  }
}

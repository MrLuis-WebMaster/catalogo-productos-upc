import type { CategoryStore } from "../ports/category-store";

export class ListSubcategories {
  constructor(private readonly categories: CategoryStore) {}

  execute(categoryCode: string) {
    return this.categories.listSubcategories(categoryCode);
  }
}

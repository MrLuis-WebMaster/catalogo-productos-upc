import type { CategoryStore } from "../ports/category-store";

export class ListCategories {
  constructor(private readonly categories: CategoryStore) {}

  execute(): Promise<{ code: string }[]> {
    return this.categories.list();
  }
}

import {
  assertCategoryMatch,
  assertProductInput,
  assertUniqueUpc,
  type ProductInput,
} from "../../domain/product-rules";
import type { CategoryStore } from "../ports/category-store";
import type { ProductStore } from "../ports/product-store";

export async function checkProduct(
  input: ProductInput,
  products: ProductStore,
  categories: CategoryStore,
  currentId?: number,
): Promise<void> {
  assertProductInput(input);
  assertUniqueUpc(await products.findIdByUpc(input.upcCode), currentId);
  assertCategoryMatch(await categories.subcategoryBelongs(input.categoryCode, input.subCategoryCode));
}

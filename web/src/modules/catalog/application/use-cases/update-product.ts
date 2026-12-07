import type { ProductWriter } from "@/modules/catalog/application/ports/catalog-client";
import {
  checkProductDraft,
  stampProduct,
  type DraftRejection,
  type Product,
  type ProductDraft,
} from "@/modules/catalog/domain/product";

export async function updateProduct(
  writer: ProductWriter,
  editing: Product,
  values: ProductDraft,
  products: Product[],
  subOptions: { code: string }[],
  actor: string,
  now: string,
): Promise<DraftRejection | null> {
  const rejection = checkProductDraft(products, values, subOptions, editing.id);
  if (rejection) {
    return rejection;
  }
  await writer.update(editing.id, stampProduct(values, editing, actor, now));
  return null;
}

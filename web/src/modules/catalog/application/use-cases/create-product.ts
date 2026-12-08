import type { ProductWriter } from "@/modules/catalog/application/ports/catalog-client";
import {
  checkProductDraft,
  stampProduct,
  type DraftRejection,
  type ProductDraft,
} from "@/modules/catalog/domain/product";

export async function createProduct(
  writer: ProductWriter,
  values: ProductDraft,
  subOptions: { code: string }[],
  actor: string,
  now: string,
): Promise<DraftRejection | null> {
  const rejection = checkProductDraft(values, subOptions);
  if (rejection) {
    return rejection;
  }
  await writer.create(stampProduct(values, null, actor, now));
  return null;
}

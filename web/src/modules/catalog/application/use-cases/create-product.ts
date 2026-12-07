import type { ProductWriter } from "@/modules/catalog/application/ports/catalog-client";
import {
  checkProductDraft,
  stampProduct,
  type DraftRejection,
  type Product,
  type ProductDraft,
} from "@/modules/catalog/domain/product";

export async function createProduct(
  writer: ProductWriter,
  values: ProductDraft,
  products: Product[],
  subOptions: { code: string }[],
  actor: string,
  now: string,
): Promise<DraftRejection | null> {
  const rejection = checkProductDraft(products, values, subOptions);
  if (rejection) {
    return rejection;
  }
  await writer.create(stampProduct(values, null, actor, now));
  return null;
}

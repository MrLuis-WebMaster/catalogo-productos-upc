import type { ProductRemover } from "@/modules/catalog/application/ports/catalog-client";

export async function removeProduct(remover: ProductRemover, id: number): Promise<void> {
  await remover.delete(id);
}

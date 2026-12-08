import type { CatalogReader } from "@/modules/catalog/application/ports/catalog-client";

export async function loadCatalog(reader: CatalogReader) {
  const categories = await reader.listCategories();
  const groups = await Promise.all(
    categories
      .filter((category) => category.code !== "")
      .map((category) => reader.listSubcategories(category.code)),
  );
  return { categories, subcategories: groups.flat() };
}

import type { CatalogReader } from "@/modules/catalog/application/ports/catalog-client";

export async function loadCatalog(reader: CatalogReader) {
  const [products, categories] = await Promise.all([reader.listProducts(), reader.listCategories()]);
  const groups = await Promise.all(
    categories
      .filter((category) => category.code !== "")
      .map((category) => reader.listSubcategories(category.code)),
  );
  return { products, categories, subcategories: groups.flat() };
}

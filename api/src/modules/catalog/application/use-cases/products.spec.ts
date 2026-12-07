import { CreateProduct } from "./create-product";
import type { CategoryStore } from "../ports/category-store";
import type { ProductStore, ProductView } from "../ports/product-store";
import type { ProductInput } from "../../domain/product-rules";

const input: ProductInput = {
  upcCode: "123456789012",
  upcDescription: "Agua",
  categoryCode: "BEB",
  subCategoryCode: "BEB-AGU",
  dateAdded: "2026-01-15T14:30:00Z",
  updatedDate: "2026-01-15T14:30:00Z",
  addedBy: "admin",
  modifiedBy: "admin",
};

function stores(existing: ProductView[] = []) {
  const products: ProductStore = {
    list: async () => existing,
    findById: async (id) => existing.find((item) => item.id === id) ?? null,
    findIdByUpc: async (upc) => existing.find((item) => item.upcCode === upc)?.id ?? null,
    insert: async (value) => ({ ...value, id: 99 }),
    update: async () => null,
    delete: async () => false,
  };
  const categories: CategoryStore = {
    list: async () => [],
    subcategoryBelongs: async (category, sub) => category === "BEB" && sub === "BEB-AGU",
    listSubcategories: async () => [],
  };
  return { products, categories };
}

describe("CreateProduct", () => {
  it.each(["upcCode", "categoryCode", "subCategoryCode"] as const)("names a missing %s", async (field) => {
    const { products, categories } = stores();
    await expect(new CreateProduct(products, categories).execute({ ...input, [field]: " " })).rejects.toThrow(
      `${field} es obligatorio`,
    );
  });

  it("rejects a code that already exists", async () => {
    const { products, categories } = stores([{ ...input, id: 1 }]);
    await expect(new CreateProduct(products, categories).execute(input)).rejects.toThrow("upcCode ya existe");
  });
});

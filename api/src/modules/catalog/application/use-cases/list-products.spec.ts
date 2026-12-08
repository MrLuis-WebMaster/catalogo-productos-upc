import { ListProducts } from "./list-products";
import type { ProductStore, ProductView } from "../ports/product-store";
import type { RawProductListQuery } from "../../domain/product-list";

const rows: ProductView[] = [
  {
    id: 1,
    upcCode: "111",
    upcDescription: "Leche",
    categoryCode: "LAC",
    subCategoryCode: "LAC-LEC",
    dateAdded: "2026-02-30T10:00:00Z",
    updatedDate: "2026-04-02T18:45:00Z",
    addedBy: "kmartinez",
    modifiedBy: "kmartinez",
  },
  {
    id: 2,
    upcCode: "222",
    upcDescription: "Croissant",
    categoryCode: "PAN",
    subCategoryCode: "PAN-DUL",
    dateAdded: "15/03/2026 10:00",
    updatedDate: "2026-04-02T18:45:00Z",
    addedBy: "kmartinez",
    modifiedBy: "kmartinez",
  },
  {
    id: 3,
    upcCode: "333",
    upcDescription: "Agua",
    categoryCode: "BEB",
    subCategoryCode: "BEB-AGU",
    dateAdded: "2026-01-19T13:52:50Z",
    updatedDate: "2026-01-31T14:36:50Z",
    addedBy: "mrivera",
    modifiedBy: "kmartinez",
  },
];

function store(items: ProductView[] = rows): ProductStore {
  return {
    list: async () => items,
    findById: async () => null,
    findIdByUpc: async () => null,
    insert: async (value) => ({ ...value, id: 9 }),
    update: async () => null,
    delete: async () => false,
  };
}

const empty: RawProductListQuery = {
  search: "",
  categoryCode: "",
  subCategoryCode: "",
  sort: "",
  direction: "",
  page: "",
  pageSize: "",
};

describe("ListProducts", () => {
  it("searches the description without matching the author", async () => {
    const page = await new ListProducts(store()).execute({ ...empty, search: "croi" });
    expect(page.items.map((item) => item.id)).toEqual([2]);
    expect(page.total).toBe(1);
  });

  it("filters by category and subcategory", async () => {
    const page = await new ListProducts(store()).execute({
      ...empty,
      categoryCode: "LAC",
      subCategoryCode: "LAC-LEC",
    });
    expect(page.items.map((item) => item.id)).toEqual([1]);
  });

  it("sorts both stored date forms, including an impossible day", async () => {
    const page = await new ListProducts(store()).execute({ ...empty, sort: "dateAdded", direction: "asc" });
    expect(page.items.map((item) => item.id)).toEqual([3, 1, 2]);
  });

  it("returns the requested page and the full match count", async () => {
    const many = Array.from({ length: 11 }, (_, index) => ({ ...rows[0], id: index + 1, upcCode: String(index + 1) }));
    const page = await new ListProducts(store(many)).execute({ ...empty, page: "2", pageSize: "10" });
    expect(page.items.map((item) => item.id)).toEqual([11]);
    expect(page.total).toBe(11);
    expect(page.pageCount).toBe(2);
    expect(page.page).toBe(2);
  });

  it("clamps a page past the end", async () => {
    const page = await new ListProducts(store()).execute({ ...empty, page: "9", pageSize: "10" });
    expect(page.page).toBe(1);
    expect(page.items).toHaveLength(3);
  });

  it("names an invalid page size", async () => {
    await expect(new ListProducts(store()).execute({ ...empty, pageSize: "15" })).rejects.toThrow("pageSize no es válido");
  });
});

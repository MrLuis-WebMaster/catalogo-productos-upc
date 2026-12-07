import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { SEED_ACCOUNTS } from "../../../identity/domain/credentials";
import { parseCatalogCsv, type SourceRow } from "../../domain/source-row";
import { LoadCatalog } from "./load-catalog";
import type { LoadStore } from "../ports/load-store";

class MemoryStore implements LoadStore {
  categories = new Set<string>();
  subcategories = new Set<string>();
  products = new Map<number, SourceRow>();
  users = new Map<string, { password: string; role: string }>();

  async saveCategory(code: string) {
    this.categories.add(code);
  }
  async saveSubcategory(categoryCode: string, code: string) {
    this.subcategories.add(`${categoryCode}|${code}`);
  }
  async upsertProduct(row: SourceRow) {
    this.products.set(row.sourceRow, row);
  }
  async ensureUser(email: string, password: string, role: string) {
    if (!this.users.has(email)) {
      this.users.set(email, { password, role });
    }
  }
  async counts() {
    return {
      categories: this.categories.size,
      subcategories: this.subcategories.size,
      products: this.products.size,
    };
  }
}

describe("LoadCatalog", () => {
  const rows = parseCatalogCsv(readFileSync(resolve(__dirname, "../../../../../../data/productos.csv"), "utf8"));

  it("loads the file once and does not duplicate it the second time", async () => {
    const store = new MemoryStore();
    const load = new LoadCatalog({ read: async () => rows }, store);
    const first = await load.execute();
    const second = await load.execute();

    expect(second).toEqual(first);
    expect(first.products).toBe(120);
    expect(store.products.get(rows.find((row) => row.categoryCode === "lac")!.sourceRow)?.categoryCode).toBe("lac");
    expect([...store.products.values()].some((row) => row.dateAdded === "15/03/2026 10:00")).toBe(true);
    for (const account of SEED_ACCOUNTS) {
      expect(store.users.get(account.email)).toEqual({ password: account.password, role: account.role });
    }
  });
});

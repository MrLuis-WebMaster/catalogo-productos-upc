import { SEED_ACCOUNTS } from "../../identity/domain/credentials";
import type { SourceRow } from "../domain/source-row";

export type LoadSummary = {
  categories: number;
  subcategories: number;
  products: number;
};

export interface CatalogSource {
  read(): Promise<SourceRow[]>;
}

export interface LoadStore {
  saveCategory(code: string): Promise<void>;
  saveSubcategory(categoryCode: string, code: string): Promise<void>;
  upsertProduct(row: SourceRow): Promise<void>;
  ensureUser(email: string, password: string, role: string): Promise<void>;
  counts(): Promise<LoadSummary>;
}

export class LoadCatalog {
  constructor(
    private readonly source: CatalogSource,
    private readonly store: LoadStore,
  ) {}

  async execute(): Promise<LoadSummary> {
    const rows = await this.source.read();
    for (const row of rows) {
      await this.store.saveCategory(row.categoryCode);
      await this.store.saveSubcategory(row.categoryCode, row.subCategoryCode);
      await this.store.upsertProduct(row);
    }
    for (const account of SEED_ACCOUNTS) {
      await this.store.ensureUser(account.email, account.password, account.role);
    }
    return this.store.counts();
  }
}

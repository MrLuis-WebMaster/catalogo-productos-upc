import { SEED_ACCOUNTS } from "../../../identity/domain/credentials";
import type { CatalogSource } from "../ports/catalog-source";
import type { LoadStore, LoadSummary } from "../ports/load-store";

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

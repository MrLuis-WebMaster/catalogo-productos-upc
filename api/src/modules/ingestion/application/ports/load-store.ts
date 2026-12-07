import type { SourceRow } from "../../domain/source-row";

export type LoadSummary = {
  categories: number;
  subcategories: number;
  products: number;
};

export interface LoadStore {
  saveCategory(code: string): Promise<void>;
  saveSubcategory(categoryCode: string, code: string): Promise<void>;
  upsertProduct(row: SourceRow): Promise<void>;
  ensureUser(email: string, password: string, role: string): Promise<void>;
  counts(): Promise<LoadSummary>;
}

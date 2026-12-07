export interface CategoryStore {
  list(): Promise<{ code: string }[]>;
  subcategoryBelongs(categoryCode: string, subCategoryCode: string): Promise<boolean>;
  listSubcategories(categoryCode: string): Promise<{ code: string; categoryCode: string }[]>;
}

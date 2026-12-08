export type Product = {
  id: number;
  upcCode: string;
  upcDescription: string;
  categoryCode: string;
  subCategoryCode: string;
  dateAdded: string;
  updatedDate: string;
  addedBy: string;
  modifiedBy: string;
};

export type ProductDraft = {
  upcCode: string;
  upcDescription: string;
  categoryCode: string;
  subCategoryCode: string;
};

export type StampedProduct = ProductDraft & {
  dateAdded: string;
  updatedDate: string;
  addedBy: string;
  modifiedBy: string;
};

export type Category = { code: string };
export type Subcategory = { code: string; categoryCode: string };

export type DraftRejection = { field: "subCategoryCode"; message: string };

export const emptyProduct: ProductDraft = {
  upcCode: "",
  upcDescription: "",
  categoryCode: "",
  subCategoryCode: "",
};

export function subcategoryBelongs(options: { code: string }[], code: string): boolean {
  return options.some((item) => item.code === code);
}

export function checkProductDraft(values: ProductDraft, subOptions: { code: string }[]): DraftRejection | null {
  if (!subcategoryBelongs(subOptions, values.subCategoryCode)) {
    return { field: "subCategoryCode", message: "subCategoryCode no pertenece a la categoría" };
  }
  return null;
}

export function stampProduct(values: ProductDraft, editing: Product | null, actor: string, now: string): StampedProduct {
  return {
    ...values,
    dateAdded: editing?.dateAdded || now,
    updatedDate: now,
    addedBy: editing?.addedBy || actor,
    modifiedBy: actor,
  };
}

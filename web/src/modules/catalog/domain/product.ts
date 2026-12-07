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

export type DraftRejection = { field: "upcCode" | "subCategoryCode"; message: string };

export const emptyProduct: ProductDraft = {
  upcCode: "",
  upcDescription: "",
  categoryCode: "",
  subCategoryCode: "",
};

export function hasDuplicateUpc(products: Product[], upcCode: string, editingId?: number): boolean {
  return products.some((item) => item.upcCode === upcCode && item.id !== editingId);
}

export function subcategoryBelongs(options: { code: string }[], code: string): boolean {
  return options.some((item) => item.code === code);
}

export function checkProductDraft(
  products: Product[],
  values: ProductDraft,
  subOptions: { code: string }[],
  editingId?: number,
): DraftRejection | null {
  if (hasDuplicateUpc(products, values.upcCode, editingId)) {
    return { field: "upcCode", message: "upcCode ya existe" };
  }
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

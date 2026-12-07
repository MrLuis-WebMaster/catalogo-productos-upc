import { DomainError } from "../../../shared/domain-error";

export type ProductInput = {
  upcCode: string;
  upcDescription: string;
  categoryCode: string;
  subCategoryCode: string;
  dateAdded: string;
  updatedDate: string;
  addedBy: string;
  modifiedBy: string;
};

export function assertProductInput(input: ProductInput): void {
  for (const field of ["upcCode", "categoryCode", "subCategoryCode"] as const) {
    if (!input[field] || input[field].trim() === "") {
      throw new DomainError(`${field} es obligatorio`, "REQUIRED");
    }
  }
}

export function assertUniqueUpc(existingId: number | null, currentId?: number): void {
  if (existingId !== null && existingId !== currentId) {
    throw new DomainError("upcCode ya existe", "DUPLICATE");
  }
}

export function assertCategoryMatch(belongs: boolean): void {
  if (!belongs) {
    throw new DomainError("subCategoryCode no pertenece a la categoría", "CATEGORY");
  }
}

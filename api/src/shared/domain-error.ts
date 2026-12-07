export type DomainCode =
  | "REQUIRED"
  | "DUPLICATE"
  | "NOT_FOUND"
  | "CATEGORY"
  | "UNAUTHORIZED"
  | "FORBIDDEN";

export class DomainError extends Error {
  constructor(
    message: string,
    readonly code: DomainCode,
  ) {
    super(message);
  }
}

export const DOMAIN_STATUS: Record<DomainCode, number> = {
  REQUIRED: 400,
  DUPLICATE: 400,
  CATEGORY: 400,
  NOT_FOUND: 404,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
};

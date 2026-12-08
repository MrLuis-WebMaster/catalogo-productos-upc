export const Role = {
  admin: "admin",
  manager: "manager",
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export function roleFrom(value: string): Role | null {
  if (value === Role.admin || value === Role.manager) {
    return value;
  }
  return null;
}

export function canMaintainCatalog(role: Role | null): boolean {
  return role === Role.admin;
}

export function roleLabel(role: Role | null): string {
  if (role === Role.admin) return "Admin";
  if (role === Role.manager) return "Manager";
  return "";
}

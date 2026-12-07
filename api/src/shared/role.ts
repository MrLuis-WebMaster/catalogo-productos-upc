export const Role = {
  admin: "admin",
  manager: "manager",
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export function roleFrom(value: string): Role {
  if (value === Role.admin) {
    return Role.admin;
  }
  return Role.manager;
}

export function canMaintainCatalog(role: string | null | undefined): boolean {
  return role === Role.admin;
}

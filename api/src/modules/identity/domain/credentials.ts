import { DomainError } from "../../../shared/domain-error";
import { Role } from "../../../shared/role";

export type Account = {
  id: number;
  email: string;
  password: string;
  role: Role;
};

export function assertCanSignIn(account: Account | null, password: string): Account {
  if (!account) {
    throw new DomainError("El usuario no existe", "UNAUTHORIZED");
  }
  if (account.password !== password) {
    throw new DomainError("La contraseña es incorrecta", "UNAUTHORIZED");
  }
  return account;
}

export const SEED_ACCOUNTS: Account[] = [
  { id: 0, email: "admin@prueba.local", password: "Admin123!", role: Role.admin },
  { id: 0, email: "manager@prueba.local", password: "Manager123!", role: Role.manager },
];

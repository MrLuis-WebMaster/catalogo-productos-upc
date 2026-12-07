import type { Account } from "../../domain/credentials";

export interface AccountStore {
  findByEmail(email: string): Promise<Account | null>;
}

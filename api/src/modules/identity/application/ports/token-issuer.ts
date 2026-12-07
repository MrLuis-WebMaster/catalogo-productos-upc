import type { Account } from "../../domain/credentials";

export interface TokenIssuer {
  sign(account: Account, secret: string): string;
}

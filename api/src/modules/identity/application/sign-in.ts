import { DomainError } from "../../../shared/domain-error";
import { assertCanSignIn, type Account } from "../domain/credentials";

export interface AccountStore {
  findByEmail(email: string): Promise<Account | null>;
}

export interface TokenIssuer {
  sign(account: Account, secret: string): string;
}

export class SignIn {
  constructor(
    private readonly accounts: AccountStore,
    private readonly tokens: TokenIssuer,
  ) {}

  async execute(username: string, password: string, secret: string): Promise<{ accessToken: string }> {
    if (!secret) {
      throw new DomainError("X-Jwt-Secret es obligatorio", "UNAUTHORIZED");
    }
    const account = assertCanSignIn(await this.accounts.findByEmail(username), password);
    return { accessToken: this.tokens.sign(account, secret) };
  }
}

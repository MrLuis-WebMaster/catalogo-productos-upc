import { Injectable } from "@nestjs/common";
import { sign } from "jsonwebtoken";
import type { TokenIssuer } from "../../../application/ports/token-issuer";
import type { Account } from "../../../domain/credentials";

@Injectable()
export class JwtTokenIssuer implements TokenIssuer {
  sign(account: Account, secret: string): string {
    return sign({ sub: account.email, role: account.role }, secret, { algorithm: "HS256" });
  }
}

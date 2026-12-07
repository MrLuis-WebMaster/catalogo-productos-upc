import { Injectable } from "@nestjs/common";
import { sign } from "jsonwebtoken";
import type { Account } from "../domain/credentials";
import type { TokenIssuer } from "../application/sign-in";

@Injectable()
export class JwtTokenIssuer implements TokenIssuer {
  sign(account: Account, secret: string): string {
    return sign({ sub: account.email, role: account.role }, secret, { algorithm: "HS256" });
  }
}

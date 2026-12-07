import { Module } from "@nestjs/common";
import { SignIn } from "./application/use-cases/sign-in";
import { AuthController } from "./infrastructure/adapters/http/auth.controller";
import { PrismaAccountStore } from "./infrastructure/adapters/persistence/prisma-account.store";
import { JwtTokenIssuer } from "./infrastructure/adapters/tokens/jwt-token.issuer";

@Module({
  controllers: [AuthController],
  providers: [
    PrismaAccountStore,
    JwtTokenIssuer,
    {
      provide: SignIn,
      useFactory: (accounts: PrismaAccountStore, tokens: JwtTokenIssuer) => new SignIn(accounts, tokens),
      inject: [PrismaAccountStore, JwtTokenIssuer],
    },
  ],
})
export class IdentityModule {}

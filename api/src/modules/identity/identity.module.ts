import { Module } from "@nestjs/common";
import { SignIn } from "./application/sign-in";
import { AuthController } from "./infrastructure/auth.controller";
import { JwtTokenIssuer } from "./infrastructure/jwt-token.issuer";
import { PrismaAccountStore } from "./infrastructure/prisma-account.store";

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

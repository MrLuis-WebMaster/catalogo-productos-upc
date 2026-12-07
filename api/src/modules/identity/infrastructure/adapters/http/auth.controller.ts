import { Controller, Get, Headers, Query } from "@nestjs/common";
import { SignIn } from "../../../application/use-cases/sign-in";

@Controller("auth")
export class AuthController {
  constructor(private readonly signIn: SignIn) {}

  @Get("login")
  login(
    @Query("username") username = "",
    @Query("password") password = "",
    @Headers("x-jwt-secret") secret = "",
  ) {
    return this.signIn.execute(username, password, secret);
  }
}

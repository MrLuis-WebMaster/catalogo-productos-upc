import { decode, sign } from "jsonwebtoken";
import type { Account } from "../../domain/credentials";
import { SignIn } from "./sign-in";

const admin: Account = { id: 1, email: "admin@prueba.local", password: "Admin123!", role: "admin" };

describe("SignIn", () => {
  const signIn = new SignIn(
    { findByEmail: async (email) => (email === admin.email ? admin : null) },
    { sign: (account, secret) => sign({ sub: account.email, role: account.role }, secret, { algorithm: "HS256" }) },
  );

  it("returns a token with the admin role and no expiration", async () => {
    const { accessToken } = await signIn.execute(admin.email, admin.password, "local-dev-secret");
    const payload = decode(accessToken) as { role: string; exp?: number };
    expect(payload.role).toBe("admin");
    expect(payload.exp).toBeUndefined();
  });

  it("distinguishes an unknown user from a wrong password", async () => {
    await expect(signIn.execute("missing@prueba.local", "x", "secret")).rejects.toThrow("El usuario no existe");
    await expect(signIn.execute(admin.email, "wrong", "secret")).rejects.toThrow("La contraseña es incorrecta");
  });
});

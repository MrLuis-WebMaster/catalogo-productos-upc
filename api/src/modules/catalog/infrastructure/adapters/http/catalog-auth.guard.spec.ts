import type { ExecutionContext } from "@nestjs/common";
import { sign } from "jsonwebtoken";
import { Role } from "../../../../../shared/role";
import { CatalogAuthGuard } from "./catalog-auth.guard";

const secret = "local-dev-secret";

function context(method: string, role: string, url = "/products"): ExecutionContext {
  const token = sign({ sub: `${role}@prueba.local`, role }, secret, { algorithm: "HS256" });
  const write = method !== "GET" || url.includes("/delete");
  const request = {
    headers: {
      "x-jwt-secret": secret,
      authorization: write ? undefined : `Bearer ${token}`,
    },
    method,
    originalUrl: url,
    body: write ? { token } : {},
  };
  return { switchToHttp: () => ({ getRequest: () => request }) } as ExecutionContext;
}

describe("CatalogAuthGuard", () => {
  const guard = new CatalogAuthGuard();

  it("rejects a manager write", () => {
    expect(() => guard.canActivate(context("POST", Role.manager))).toThrow("No autorizado para modificar el catálogo");
  });

  it("allows a manager to read and an admin to write", () => {
    expect(guard.canActivate(context("GET", Role.manager))).toBe(true);
    expect(guard.canActivate(context("POST", Role.admin))).toBe(true);
  });
});

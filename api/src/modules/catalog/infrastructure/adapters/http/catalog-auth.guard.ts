import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { verify } from "jsonwebtoken";
import { DomainError } from "../../../../../shared/domain-error";
import { canMaintainCatalog } from "../../../../../shared/role";

type Payload = { sub: string; role: string };

@Injectable()
export class CatalogAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const secret = request.headers["x-jwt-secret"];
    if (!secret || Array.isArray(secret)) {
      throw new DomainError("X-Jwt-Secret es obligatorio", "UNAUTHORIZED");
    }
    const write = request.method !== "GET" || String(request.originalUrl ?? request.url).includes("/delete");
    const header = request.headers.authorization as string | undefined;
    const token = write ? request.body?.token : header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    if (!token) {
      throw new DomainError("Token inválido", "UNAUTHORIZED");
    }
    try {
      const payload = verify(token, secret, { algorithms: ["HS256"] }) as Payload;
      if (write && !canMaintainCatalog(payload.role)) {
        throw new DomainError("No autorizado para modificar el catálogo", "FORBIDDEN");
      }
      request.user = payload;
      return true;
    } catch (error) {
      if (error instanceof DomainError) {
        throw error;
      }
      throw new DomainError("Token inválido", "UNAUTHORIZED");
    }
  }
}

import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../../shared/prisma.service";
import type { AccountStore } from "../../../application/ports/account-store";
import type { Account } from "../../../domain/credentials";
import { roleFrom } from "../../../../../shared/role";

@Injectable()
export class PrismaAccountStore implements AccountStore {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<Account | null> {
    const user = await this.prisma.client.user.findUnique({ where: { email } });
    if (!user) {
      return null;
    }
    return { id: user.id, email: user.email, password: user.password, role: roleFrom(user.role) };
  }
}

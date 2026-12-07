import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

@Controller()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("health")
  async health(): Promise<{ api: string; database: string }> {
    await this.prisma.client.$queryRaw`SELECT 1`;
    return { api: "ok", database: "ok" };
  }
}

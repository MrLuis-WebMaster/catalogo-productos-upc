import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../../shared/prisma.service";
import type { CategoryStore } from "../../../application/ports/category-store";

@Injectable()
export class PrismaCategoryStore implements CategoryStore {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.client.category.findMany({ orderBy: { code: "asc" }, select: { code: true } });
  }

  async subcategoryBelongs(categoryCode: string, subCategoryCode: string): Promise<boolean> {
    const found = await this.prisma.client.subcategory.findUnique({
      where: { categoryCode_code: { categoryCode, code: subCategoryCode } },
      select: { code: true },
    });
    return found !== null;
  }

  listSubcategories(categoryCode: string) {
    return this.prisma.client.subcategory.findMany({
      where: { categoryCode },
      orderBy: { code: "asc" },
      select: { code: true, categoryCode: true },
    });
  }
}

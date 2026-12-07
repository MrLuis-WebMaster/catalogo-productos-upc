import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../shared/prisma.service";
import type { CategoryStore, ProductStore, ProductView } from "../application/products";
import type { ProductInput } from "../domain/product-rules";

const productSelect = {
  id: true,
  upcCode: true,
  upcDescription: true,
  categoryCode: true,
  subCategoryCode: true,
  dateAdded: true,
  updatedDate: true,
  addedBy: true,
  modifiedBy: true,
} as const;

@Injectable()
export class PrismaProductStore implements ProductStore {
  constructor(private readonly prisma: PrismaService) {}

  list(): Promise<ProductView[]> {
    return this.prisma.client.product.findMany({ orderBy: { id: "asc" }, select: productSelect });
  }

  findById(id: number): Promise<ProductView | null> {
    return this.prisma.client.product.findUnique({ where: { id }, select: productSelect });
  }

  async findIdByUpc(upcCode: string): Promise<number | null> {
    const found = await this.prisma.client.product.findFirst({ where: { upcCode }, select: { id: true } });
    return found?.id ?? null;
  }

  insert(input: ProductInput): Promise<ProductView> {
    return this.prisma.client.product.create({
      data: { ...input, sourceId: "" },
      select: productSelect,
    });
  }

  async update(id: number, input: ProductInput): Promise<ProductView | null> {
    try {
      return await this.prisma.client.product.update({ where: { id }, data: input, select: productSelect });
    } catch {
      return null;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.prisma.client.product.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}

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

import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../../shared/prisma.service";
import type { ProductStore, ProductView } from "../../../application/ports/product-store";
import type { ProductInput } from "../../../domain/product-rules";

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

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../shared/prisma.service";
import type { LoadStore } from "../application/load-catalog";
import { parseCatalogCsv, type SourceRow } from "../domain/source-row";
import type { CatalogSource } from "../application/load-catalog";

export function resolveCsvPath(): string {
  const candidates = [
    process.env.CSV_PATH,
    resolve(process.cwd(), "data/productos.csv"),
    resolve(process.cwd(), "../data/productos.csv"),
  ].filter((value): value is string => Boolean(value));
  return candidates.find((candidate) => existsSync(candidate)) ?? candidates[0];
}

@Injectable()
export class FileCatalogSource implements CatalogSource {
  read(): Promise<SourceRow[]> {
    return Promise.resolve(parseCatalogCsv(readFileSync(resolveCsvPath(), "utf8")));
  }
}

@Injectable()
export class PrismaLoadStore implements LoadStore {
  constructor(private readonly prisma: PrismaService) {}

  async saveCategory(code: string): Promise<void> {
    await this.prisma.client.category.upsert({ where: { code }, create: { code }, update: {} });
  }

  async saveSubcategory(categoryCode: string, code: string): Promise<void> {
    await this.prisma.client.subcategory.upsert({
      where: { categoryCode_code: { categoryCode, code } },
      create: { categoryCode, code },
      update: {},
    });
  }

  async upsertProduct(row: SourceRow): Promise<void> {
    const data = {
      sourceId: row.sourceId,
      upcCode: row.upcCode,
      upcDescription: row.upcDescription,
      categoryCode: row.categoryCode,
      subCategoryCode: row.subCategoryCode,
      dateAdded: row.dateAdded,
      updatedDate: row.updatedDate,
      addedBy: row.addedBy,
      modifiedBy: row.modifiedBy,
    };
    await this.prisma.client.product.upsert({
      where: { sourceRow: row.sourceRow },
      create: { ...data, sourceRow: row.sourceRow },
      update: data,
    });
  }

  async ensureUser(email: string, password: string, role: string): Promise<void> {
    await this.prisma.client.user.upsert({
      where: { email },
      create: { email, password, role },
      update: {},
    });
  }

  async counts() {
    const [categories, subcategories, products] = await Promise.all([
      this.prisma.client.category.count(),
      this.prisma.client.subcategory.count(),
      this.prisma.client.product.count(),
    ]);
    return { categories, subcategories, products };
  }
}

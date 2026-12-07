import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Injectable } from "@nestjs/common";
import type { CatalogSource } from "../../../application/ports/catalog-source";
import { parseCatalogCsv, type SourceRow } from "../../../domain/source-row";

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

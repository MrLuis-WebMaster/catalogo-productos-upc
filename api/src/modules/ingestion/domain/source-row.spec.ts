import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseCatalogCsv } from "../domain/source-row";

describe("parseCatalogCsv", () => {
  const file = resolve(__dirname, "../../../../../data/productos.csv");
  const rows = parseCatalogCsv(readFileSync(file, "utf8"));

  it("keeps every source row, including the description that contains a comma", () => {
    expect(rows).toHaveLength(120);
    expect(rows.some((row) => row.upcDescription.includes("Pasas y Miel"))).toBe(true);
  });

  it("preserves lowercase codes and the non-ISO date", () => {
    expect(rows.some((row) => row.categoryCode === "lac" && row.subCategoryCode === "lac-yog")).toBe(true);
    expect(rows.some((row) => row.dateAdded === "15/03/2026 10:00")).toBe(true);
    expect(rows.some((row) => row.upcCode === " 863794026546 ")).toBe(true);
  });
});

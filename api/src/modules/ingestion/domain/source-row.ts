export type SourceRow = {
  sourceRow: number;
  sourceId: string;
  upcDescription: string;
  upcCode: string;
  categoryCode: string;
  subCategoryCode: string;
  dateAdded: string;
  updatedDate: string;
  addedBy: string;
  modifiedBy: string;
};

export function parseCatalogCsv(text: string): SourceRow[] {
  const table = parseCsv(text.replace(/^\uFEFF/, ""));
  const header = table[0] ?? [];
  const index = new Map(header.map((name, position) => [name.trim(), position]));
  const column = (row: string[], name: string) => row[index.get(name) ?? -1] ?? "";

  return table.slice(1).flatMap((raw, position) => {
    const cols = raw.length === 10 ? [raw[0], `${raw[1]},${raw[2]}`, ...raw.slice(3)] : raw;
    if (cols.every((cell) => cell.trim() === "")) {
      return [];
    }
    return [
      {
        sourceRow: position + 1,
        sourceId: column(cols, "Id"),
        upcDescription: column(cols, "UpcDescription"),
        upcCode: column(cols, "UpcCode"),
        categoryCode: column(cols, "CategoryCode"),
        subCategoryCode: column(cols, "SubCategoryCode"),
        dateAdded: column(cols, "DateAdded"),
        updatedDate: column(cols, "UpdatedDate"),
        addedBy: column(cols, "AddedBy"),
        modifiedBy: column(cols, "ModifiedBy"),
      },
    ];
  });
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

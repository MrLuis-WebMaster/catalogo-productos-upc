import { Table } from "@/shared/ui/table";
import { formatCatalogDate } from "@/shared/time/format-catalog-date";
import type { ProductSortKey, SortDirection } from "@/modules/catalog/domain/product-page";
import type { Product } from "@/modules/catalog/domain/product";

const columns: { key: ProductSortKey; label: string }[] = [
  { key: "upcDescription", label: "Descripción" },
  { key: "upcCode", label: "UPC" },
  { key: "categoryCode", label: "Categoría" },
  { key: "subCategoryCode", label: "Subcategoría" },
  { key: "dateAdded", label: "Alta" },
  { key: "updatedDate", label: "Modificación" },
];

export function ProductTable({
  products,
  emptyLabel,
  sortKey,
  sortDirection,
  onSort,
  onOpen,
}: {
  products: Product[];
  emptyLabel: string;
  sortKey: ProductSortKey | null;
  sortDirection: SortDirection;
  onSort: (key: ProductSortKey) => void;
  onOpen: (product: Product) => void;
}) {
  return (
    <Table label="Productos" className="h-full">
      <thead>
        <tr>
          {columns.map((column) => {
            const active = sortKey === column.key;
            const pinned = column.key === "upcDescription";
            return (
              <th
                key={column.key}
                scope="col"
                aria-sort={active ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
                className={`sticky top-0 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-left ${pinned ? "left-0 z-20" : "z-10"}`}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 rounded-sm text-[12px] font-medium outline-none hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] ${active ? "text-[var(--ink)]" : "text-[var(--ink-soft)]"}`}
                  onClick={() => onSort(column.key)}
                >
                  {column.label}
                  {active ? <SortMark direction={sortDirection} /> : null}
                </button>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="px-3 py-10 text-center text-[var(--ink-soft)]">
              {emptyLabel}
            </td>
          </tr>
        ) : (
          products.map((product) => (
            <tr
              key={product.id}
              tabIndex={0}
              className="group cursor-pointer hover:bg-[var(--surface-hover)] focus-visible:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--focus)]"
              aria-label={`Ver ${product.upcDescription || product.upcCode}`}
              onClick={() => onOpen(product)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpen(product);
                }
              }}
            >
              <td className="sticky left-0 z-10 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-[var(--ink)] group-hover:bg-[var(--surface-hover)] group-focus-visible:bg-[var(--surface-hover)]">
                {product.upcDescription}
              </td>
              <td className="border-b border-[var(--line)] px-3 py-2.5 text-[var(--ink-soft)] tabular-nums">{product.upcCode}</td>
              <td className="border-b border-[var(--line)] px-3 py-2.5 text-[var(--ink-soft)]">{product.categoryCode}</td>
              <td className="border-b border-[var(--line)] px-3 py-2.5 text-[var(--ink-soft)]">{product.subCategoryCode}</td>
              <td className="border-b border-[var(--line)] px-3 py-2.5 whitespace-nowrap text-[var(--ink)] tabular-nums" title={product.dateAdded}>
                {formatCatalogDate(product.dateAdded)}
              </td>
              <td className="border-b border-[var(--line)] px-3 py-2.5 whitespace-nowrap text-[var(--ink)] tabular-nums" title={product.updatedDate}>
                {formatCatalogDate(product.updatedDate)}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}

function SortMark({ direction }: { direction: SortDirection }) {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none">
      <path
        d={direction === "asc" ? "M4 10.5 8 5.5l4 5" : "M4 5.5 8 10.5l4-5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

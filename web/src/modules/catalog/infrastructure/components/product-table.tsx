import { Button } from "@/shared/ui/button";
import { Table } from "@/shared/ui/table";
import type { Product } from "@/modules/catalog/domain/product";

const headings = ["Descripción", "UPC", "Categoría", "Subcategoría", "Alta", "Modificación", "Acciones"];

export function ProductTable({
  products,
  emptyLabel,
  onOpen,
}: {
  products: Product[];
  emptyLabel: string;
  onOpen: (product: Product) => void;
}) {
  return (
    <Table label="Productos">
      <thead className="text-[var(--ink-soft)]">
        <tr>
          {headings.map((heading) => (
            <th key={heading} scope="col" className="sticky top-0 bg-[var(--canvas)] px-3 py-2 font-medium">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan={headings.length} className="px-3 py-8 text-center text-[var(--ink-soft)]">
              {emptyLabel}
            </td>
          </tr>
        ) : (
          products.map((product) => (
            <tr key={product.id} className="border-t border-[var(--line)]">
              <td className="border-t border-[var(--line)] px-3 py-2">{product.upcDescription}</td>
              <td className="border-t border-[var(--line)] px-3 py-2 tabular-nums">{product.upcCode}</td>
              <td className="border-t border-[var(--line)] px-3 py-2">{product.categoryCode}</td>
              <td className="border-t border-[var(--line)] px-3 py-2">{product.subCategoryCode}</td>
              <td className="border-t border-[var(--line)] px-3 py-2 whitespace-nowrap tabular-nums">{product.dateAdded}</td>
              <td className="border-t border-[var(--line)] px-3 py-2 whitespace-nowrap tabular-nums">{product.updatedDate}</td>
              <td className="border-t border-[var(--line)] px-3 py-2">
                <Button tone="quiet" onClick={() => onOpen(product)}>
                  Ver
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}

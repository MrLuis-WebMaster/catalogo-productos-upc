import { Button } from "@/shared/ui/button";
import { Table } from "@/shared/ui/table";
import type { Product } from "@/modules/catalog/domain/product";

const headings = ["Descripción", "UPC", "Categoría", "Subcategoría", "Alta", "Modificación", ""];

export function ProductTable({ products, onOpen }: { products: Product[]; onOpen: (product: Product) => void }) {
  return (
    <Table>
      <thead className="bg-slate-50 text-slate-600">
        <tr>
          {headings.map((heading) => (
            <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className="border-t border-slate-200">
            <td className="px-3 py-2">{product.upcDescription}</td>
            <td className="px-3 py-2">{product.upcCode}</td>
            <td className="px-3 py-2">{product.categoryCode}</td>
            <td className="px-3 py-2">{product.subCategoryCode}</td>
            <td className="px-3 py-2">{product.dateAdded}</td>
            <td className="px-3 py-2">{product.updatedDate}</td>
            <td className="px-3 py-2">
              <Button tone="quiet" onClick={() => onOpen(product)}>Ver</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

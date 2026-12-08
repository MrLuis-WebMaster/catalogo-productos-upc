import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { formatCatalogDate } from "@/shared/time/format-catalog-date";
import type { Product } from "@/modules/catalog/domain/product";

function shown(product: Product, key: keyof Product): string {
  const value = String(product[key] ?? "");
  if (key === "dateAdded" || key === "updatedDate") return formatCatalogDate(value);
  return value || "—";
}

const labels: { key: keyof Product; label: string }[] = [
  { key: "upcDescription", label: "Descripción" },
  { key: "upcCode", label: "UPC" },
  { key: "categoryCode", label: "Categoría" },
  { key: "subCategoryCode", label: "Subcategoría" },
  { key: "dateAdded", label: "Alta" },
  { key: "updatedDate", label: "Modificación" },
  { key: "addedBy", label: "Creado por" },
  { key: "modifiedBy", label: "Modificado por" },
  { key: "id", label: "Id" },
];

export function ProductDetail({
  product,
  canMaintain,
  onEdit,
  onDelete,
  onClose,
}: {
  product: Product;
  canMaintain: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onClose: () => void;
}) {
  return (
    <Dialog title={product.upcDescription || "Producto"} onClose={onClose}>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {labels.map((item) => (
          <div key={item.key}>
            <dt className="text-[12px] text-[var(--ink-soft)]">{item.label}</dt>
            <dd className="mt-0.5 break-words text-[13px] text-[var(--ink)] tabular-nums">{shown(product, item.key)}</dd>
          </div>
        ))}
      </dl>
      {canMaintain ? (
        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={() => onEdit(product)}>Editar</Button>
          <Button tone="danger" onClick={() => onDelete(product)}>
            Eliminar
          </Button>
        </div>
      ) : null}
    </Dialog>
  );
}

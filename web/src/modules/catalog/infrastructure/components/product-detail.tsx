import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { Product } from "@/modules/catalog/domain/product";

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
            <dt className="text-sm text-[var(--ink-soft)]">{item.label}</dt>
            <dd className="font-medium break-words text-[var(--ink)]">{String(product[item.key] || "—")}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        {canMaintain ? <Button onClick={() => onEdit(product)}>Editar</Button> : null}
        {canMaintain ? (
          <Button tone="danger" onClick={() => onDelete(product)}>
            Eliminar
          </Button>
        ) : null}
        <Button tone="quiet" onClick={onClose}>
          Cerrar
        </Button>
      </div>
    </Dialog>
  );
}

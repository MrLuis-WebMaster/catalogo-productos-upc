import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { Product } from "@/modules/catalog/domain/product";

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
    <Dialog title={product.upcDescription || "Producto"}>
      <dl className="grid grid-cols-2 gap-2 text-sm text-slate-700">
        {Object.entries(product).map(([key, value]) => (
          <div key={key}>
            <dt className="text-slate-500">{key}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex gap-2">
        {canMaintain ? <Button onClick={() => onEdit(product)}>Editar</Button> : null}
        {canMaintain ? <Button tone="danger" onClick={() => onDelete(product)}>Eliminar</Button> : null}
        <Button tone="quiet" onClick={onClose}>Cerrar</Button>
      </div>
    </Dialog>
  );
}

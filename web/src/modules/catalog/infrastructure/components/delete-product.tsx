import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { Product } from "@/modules/catalog/domain/product";

export function DeleteProduct({
  product,
  onConfirm,
  onCancel,
}: {
  product: Product;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Dialog title="Eliminar producto">
      <p className="text-sm text-slate-700">¿Eliminar {product.upcDescription}?</p>
      <div className="mt-4 flex gap-2">
        <Button tone="danger" onClick={onConfirm}>Eliminar</Button>
        <Button tone="quiet" onClick={onCancel}>Cancelar</Button>
      </div>
    </Dialog>
  );
}

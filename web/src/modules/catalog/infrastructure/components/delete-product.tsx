import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { Product } from "@/modules/catalog/domain/product";

export function DeleteProduct({
  product,
  busy,
  onConfirm,
  onCancel,
}: {
  product: Product;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const name = product.upcDescription || "este producto";
  return (
    <Dialog title="Eliminar producto" onClose={onCancel}>
      <p className="text-sm text-[var(--ink)]">
        ¿Eliminar {name} ({product.upcCode})?
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button tone="danger" onClick={onConfirm} disabled={busy}>
          {busy ? "Eliminando…" : "Eliminar"}
        </Button>
        <Button tone="quiet" onClick={onCancel} disabled={busy}>
          Cancelar
        </Button>
      </div>
    </Dialog>
  );
}

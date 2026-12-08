import { Suspense } from "react";
import { CatalogScreen } from "@/modules/catalog/infrastructure/screens/catalog-screen";

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="bg-[var(--canvas)] p-6 text-[13px] text-[var(--ink-soft)]">Cargando el listado.</p>}>
      <CatalogScreen />
    </Suspense>
  );
}

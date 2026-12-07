"use client";

import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { DeleteProduct } from "@/modules/catalog/infrastructure/components/delete-product";
import { ProductDetail } from "@/modules/catalog/infrastructure/components/product-detail";
import { ProductForm } from "@/modules/catalog/infrastructure/components/product-form";
import { ProductTable } from "@/modules/catalog/infrastructure/components/product-table";
import { useCatalog } from "@/modules/catalog/infrastructure/hooks/use-catalog";

export function CatalogScreen() {
  const catalog = useCatalog();
  const emptyLabel = catalog.error ? "El listado no está disponible." : "No hay productos en el catálogo.";

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8" aria-busy={catalog.loading}>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--ink)]">Productos</h1>
          {catalog.role ? (
            <p className="mt-1 text-sm text-[var(--ink-soft)]">
              {catalog.canMaintain ? "Puedes crear, editar y eliminar productos." : "Puedes consultar el catálogo."}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          {catalog.canMaintain ? <Button onClick={catalog.openCreate}>Nuevo producto</Button> : null}
          <Button tone="quiet" onClick={catalog.signOut}>
            Cerrar sesión
          </Button>
        </div>
      </header>
      {catalog.error ? <Banner>{catalog.error}</Banner> : null}
      {catalog.notice ? <Banner tone="status">{catalog.notice}</Banner> : null}
      {catalog.loading ? <Banner tone="status">Cargando productos.</Banner> : null}
      {catalog.loading ? null : (
        <ProductTable products={catalog.products} emptyLabel={emptyLabel} onOpen={catalog.open} />
      )}
      {catalog.selected ? (
        <ProductDetail
          product={catalog.selected}
          canMaintain={catalog.canMaintain}
          onEdit={catalog.openEdit}
          onDelete={catalog.askDelete}
          onClose={catalog.close}
        />
      ) : null}
      {catalog.editing !== undefined ? (
        <ProductForm
          editing={catalog.editing}
          categories={catalog.categories}
          subOptions={catalog.subOptions}
          form={catalog.form}
          busy={catalog.saving}
          onSubmit={catalog.onSave}
          onClose={catalog.closeForm}
        />
      ) : null}
      {catalog.pendingDelete ? (
        <DeleteProduct
          product={catalog.pendingDelete}
          busy={catalog.saving}
          onConfirm={catalog.confirmDelete}
          onCancel={catalog.cancelDelete}
        />
      ) : null}
    </main>
  );
}

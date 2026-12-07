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

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-teal-800">Catálogo UPC</p>
          <h1 className="text-2xl font-semibold text-slate-900">Productos</h1>
        </div>
        <div className="flex gap-2">
          {catalog.canMaintain ? <Button onClick={catalog.openCreate}>Nuevo producto</Button> : null}
          <Button tone="quiet" onClick={catalog.signOut}>Cerrar sesión</Button>
        </div>
      </header>
      {catalog.error ? <Banner>{catalog.error}</Banner> : null}
      <ProductTable products={catalog.products} onOpen={catalog.open} />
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
          onSubmit={catalog.onSave}
          onClose={catalog.closeForm}
        />
      ) : null}
      {catalog.pendingDelete ? (
        <DeleteProduct product={catalog.pendingDelete} onConfirm={catalog.confirmDelete} onCancel={catalog.cancelDelete} />
      ) : null}
    </main>
  );
}

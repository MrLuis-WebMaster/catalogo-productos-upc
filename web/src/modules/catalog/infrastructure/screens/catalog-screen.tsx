"use client";

import { useSearchParams } from "next/navigation";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { CatalogChrome } from "@/modules/catalog/infrastructure/components/catalog-chrome";
import { DeleteProduct } from "@/modules/catalog/infrastructure/components/delete-product";
import { ProductDetail } from "@/modules/catalog/infrastructure/components/product-detail";
import { ProductFilters } from "@/modules/catalog/infrastructure/components/product-filters";
import { ProductForm } from "@/modules/catalog/infrastructure/components/product-form";
import { ProductPager } from "@/modules/catalog/infrastructure/components/product-pager";
import { ProductTable } from "@/modules/catalog/infrastructure/components/product-table";
import { useCatalog } from "@/modules/catalog/infrastructure/hooks/use-catalog";

export function CatalogScreen() {
  const params = useSearchParams();
  const catalog = useCatalog({
    createOnOpen: params.get("nuevo") === "1",
    search: params.get("buscar") ?? "",
    categoryCode: params.get("categoria") ?? "",
  });
  const list = catalog.list;
  const emptyLabel = list.error
    ? "El listado no está disponible."
    : list.filtering
      ? "Ningún producto coincide."
      : "No hay productos en el catálogo.";
  const note = catalog.role && !catalog.canMaintain ? "Solo consulta" : undefined;

  return (
    <CatalogChrome
      title="Productos"
      role={catalog.role}
      note={note}
      onSignOut={catalog.signOut}
      action={catalog.canMaintain ? <Button onClick={catalog.openCreate}>Nuevo producto</Button> : null}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-4 md:p-5" aria-busy={list.loading}>
        {catalog.error ? <Banner>{catalog.error}</Banner> : null}
        {list.error ? <Banner>{list.error}</Banner> : null}
        {catalog.notice ? <Banner tone="status">{catalog.notice}</Banner> : null}
        <ProductFilters
          search={list.query.search}
          categoryCode={list.query.categoryCode}
          subCategoryCode={list.query.subCategoryCode}
          pageSize={list.query.pageSize}
          categories={catalog.categories}
          subOptions={catalog.filterSubs}
          onSearch={list.setSearch}
          onCategory={list.setCategory}
          onSubcategory={list.setSubcategory}
          onPageSize={list.setPageSize}
        />
        <div className="min-h-0 flex-1">
          <ProductTable
            products={list.result.items}
            emptyLabel={list.loading ? "Cargando el listado." : emptyLabel}
            sortKey={list.query.sortKey}
            sortDirection={list.query.sortDirection}
            onSort={list.toggleSort}
            onOpen={catalog.open}
          />
        </div>
        <ProductPager
          page={list.result.page}
          pageCount={list.result.pageCount}
          total={list.result.total}
          pageSize={list.result.pageSize}
          onPage={list.setPage}
        />
      </div>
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
    </CatalogChrome>
  );
}

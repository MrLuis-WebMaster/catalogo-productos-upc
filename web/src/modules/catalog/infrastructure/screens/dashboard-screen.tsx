"use client";

import Link from "next/link";
import { CatalogChrome } from "@/modules/catalog/infrastructure/components/catalog-chrome";
import { useDashboard } from "@/modules/catalog/infrastructure/hooks/use-dashboard";
import type { CatalogHome, CategoryTally } from "@/modules/catalog/domain/catalog-home";
import type { Product } from "@/modules/catalog/domain/product";
import { Banner } from "@/shared/ui/banner";
import { buttonClass } from "@/shared/ui/button";
import { formatCatalogDate } from "@/shared/time/format-catalog-date";

export function DashboardScreen() {
  const dashboard = useDashboard();
  const note = dashboard.role && !dashboard.canMaintain ? "Solo consulta" : undefined;

  return (
    <CatalogChrome
      title="Inicio"
      role={dashboard.role}
      note={note}
      onSignOut={dashboard.signOut}
      action={
        dashboard.canMaintain ? (
          <Link href="/products?nuevo=1" className={buttonClass("primary")}>
            Nuevo producto
          </Link>
        ) : null
      }
    >
      <div className="min-h-0 flex-1 overflow-auto p-4 md:p-6" aria-busy={dashboard.loading}>
        {dashboard.error ? <Banner>{dashboard.error}</Banner> : null}
        {dashboard.loading ? (
          <p className="text-[13px] text-[var(--ink-soft)]">Cargando el catálogo.</p>
        ) : dashboard.snapshot ? (
          <HomeBody home={dashboard.snapshot} />
        ) : null}
      </div>
    </CatalogChrome>
  );
}

function HomeBody({ home }: { home: CatalogHome }) {
  const peak = home.categories.reduce((max, item) => Math.max(max, item.total), 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(16rem,0.8fr)]">
        <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 md:p-6">
          {home.latest ? <Ticket product={home.latest} /> : <EmptyTicket />}
          <p className="mt-6 border-t border-[var(--line)] pt-4 text-[13px] tabular-nums text-[var(--ink)]">
            {unit(home.productTotal, "producto", "productos")}
            <span className="text-[var(--ink-soft)]"> · </span>
            {unit(home.categoryTotal, "categoría", "categorías")}
            <span className="text-[var(--ink-soft)]"> · </span>
            {unit(home.subcategoryTotal, "subcategoría", "subcategorías")}
          </p>
        </article>
        <section className="min-w-0">
          <h2 className="mb-3 text-[15px] font-medium tracking-[-0.02em]">Por categoría</h2>
          {home.categories.length === 0 ? (
            <p className="text-[13px] text-[var(--ink-soft)]">No hay categorías.</p>
          ) : (
            <ul className="max-h-[min(24rem,70vh)] overflow-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]">
              {home.categories.map((item) => (
                <li key={item.code} className="border-b border-[var(--line)] last:border-b-0">
                  <CategoryRow item={item} peak={peak} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      {home.recent.length > 0 ? (
        <section>
          <h2 className="mb-3 text-[15px] font-medium tracking-[-0.02em]">Cambios recientes</h2>
          <ul className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
            {home.recent.map((product) => (
              <li key={product.id} className="border-b border-[var(--line)] last:border-b-0">
                <RecentRow product={product} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function Ticket({ product }: { product: Product }) {
  return (
    <div>
      <Link
        href={productHref(product)}
        className="text-[1.65rem] font-medium leading-tight tracking-[-0.03em] text-[var(--ink)] underline-offset-[0.18em] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
      >
        {product.upcDescription || "Producto sin descripción"}
      </Link>
      <p className="mt-2 text-[15px] tabular-nums tracking-[0.04em] text-[var(--ink-soft)]">{product.upcCode}</p>
      <p className="mt-4 text-[13px] text-[var(--ink)]">
        {product.categoryCode} · {product.subCategoryCode}
      </p>
      <p className="mt-1 text-[13px] text-[var(--ink-soft)]">
        {formatCatalogDate(product.updatedDate)} · Modificado por {product.modifiedBy || "—"}
      </p>
    </div>
  );
}

function EmptyTicket() {
  return <h2 className="text-[1.65rem] font-medium leading-tight tracking-[-0.03em]">No hay productos en el catálogo.</h2>;
}

function CategoryRow({ item, peak }: { item: CategoryTally; peak: number }) {
  const ratio = peak === 0 || item.total === 0 ? 0 : Math.round((item.total / peak) * 100);
  return (
    <Link
      href={`/products?categoria=${encodeURIComponent(item.code)}`}
      className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 px-3 py-2.5 outline-none hover:bg-[var(--quiet-hover)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus)]"
    >
      <span className="font-medium text-[var(--ink)]">{item.code}</span>
      <span className="relative h-px bg-[var(--line)]" aria-hidden="true">
        <span className="absolute inset-y-[-0.5px] left-0 bg-[var(--accent)]" style={{ width: `${ratio}%` }} />
      </span>
      <span className="text-right tabular-nums text-[var(--ink-soft)]">{item.total}</span>
    </Link>
  );
}

function RecentRow({ product }: { product: Product }) {
  return (
    <Link
      href={productHref(product)}
      className="grid gap-1 px-4 py-3 outline-none hover:bg-[var(--quiet-hover)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
    >
      <span className="break-words font-medium text-[var(--ink)]">{product.upcDescription || product.upcCode}</span>
      <span className="tabular-nums text-[13px] text-[var(--ink-soft)]">{formatCatalogDate(product.updatedDate)}</span>
      <span className="text-[13px] text-[var(--ink-soft)] sm:col-span-2">
        {product.upcCode} · {product.categoryCode} · {product.modifiedBy || "—"}
      </span>
    </Link>
  );
}

function productHref(product: Product) {
  return `/products?buscar=${encodeURIComponent(product.upcCode)}`;
}

function unit(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

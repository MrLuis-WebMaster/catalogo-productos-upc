import { Button } from "@/shared/ui/button";

export function ProductPager({
  page,
  pageCount,
  total,
  pageSize,
  onPage,
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onPage: (page: number) => void;
}) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-[13px] text-[var(--ink-soft)] tabular-nums">
        {total === 0 ? "0 resultados" : `${start}–${end} de ${total}`}
      </p>
      <div className="flex items-center gap-2">
        <p className="text-[13px] text-[var(--ink-soft)] tabular-nums">
          Página {page} de {pageCount}
        </p>
        <Button tone="quiet" type="button" onClick={() => onPage(page - 1)} disabled={page <= 1}>
          Anterior
        </Button>
        <Button tone="quiet" type="button" onClick={() => onPage(page + 1)} disabled={page >= pageCount}>
          Siguiente
        </Button>
      </div>
    </div>
  );
}

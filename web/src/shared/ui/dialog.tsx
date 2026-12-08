"use client";

import { useEffect, useId, useRef } from "react";

export function Dialog({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previous = document.activeElement;
    const panel = panelRef.current;
    const focusable = panel?.querySelector<HTMLElement>(
      "input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([data-dialog-close]):not([disabled])",
    );
    (focusable ?? panel)?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeRef.current();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--shade)] p-4" onMouseDown={() => closeRef.current()}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="max-h-[calc(100vh-2rem)] w-full max-w-md animate-[catalog-rise_180ms_cubic-bezier(0.16,1,0.3,1)] overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.72)] outline-none"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start gap-3">
          <h2 id={titleId} className="min-w-0 flex-1 text-base font-medium tracking-[-0.02em] text-[var(--ink)]">
            {title}
          </h2>
          <button
            type="button"
            data-dialog-close
            aria-label="Cerrar"
            onClick={() => closeRef.current()}
            className="-mr-1 -mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-[var(--ink-soft)] outline-none hover:bg-[var(--quiet-hover)] hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none">
              <path d="M4 4.5 12 12.5M12 4.5 4 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

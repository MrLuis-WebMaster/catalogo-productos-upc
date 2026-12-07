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
    const focusable = panel?.querySelector<HTMLElement>("input, select, textarea, button");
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
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-[var(--shade)] p-4" onMouseDown={() => closeRef.current()}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="max-h-[calc(100vh-2rem)] w-full max-w-md animate-[catalog-rise_180ms_cubic-bezier(0.16,1,0.3,1)] overflow-y-auto rounded-lg bg-[var(--surface)] p-5 shadow-[0_16px_40px_-16px_rgba(15,23,42,0.45)] outline-none"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id={titleId} className="mb-4 text-lg font-semibold text-[var(--ink)]">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

export type ShellNavItem = {
  href: string;
  label: string;
  current: boolean;
  icon: "home" | "products";
};

export function AppShell({
  title,
  nav,
  roleLabel,
  note,
  onSignOut,
  action,
  children,
}: {
  title: string;
  nav: ShellNavItem[];
  roleLabel: string;
  note?: string;
  onSignOut: () => void;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    asideRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex h-svh overflow-hidden bg-[var(--canvas)] text-[var(--ink)]">
      {open ? (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-30 bg-[var(--shade)] md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <aside
        ref={asideRef}
        id={panelId}
        className={`fixed inset-y-0 left-0 z-40 flex w-[15.5rem] flex-col bg-[var(--rail)] text-[var(--rail-ink)] motion-reduce:transition-none transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="px-4 pb-2 pt-5">
          <p className="text-base font-medium tracking-[-0.03em]">Catálogo</p>
        </div>
        <nav className="flex flex-col gap-1 px-2" aria-label="Secciones">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--rail-ink)] ${item.current ? "bg-[var(--rail-active)] text-[var(--rail-ink)]" : "text-[var(--rail-soft)] hover:bg-[var(--rail-hover)] hover:text-[var(--rail-ink)]"}`}
            >
              <ShellIcon name={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-[var(--rail-line)] px-3 pb-12 pt-3">
          {roleLabel ? <p className="px-1.5 text-[12px] text-[var(--rail-soft)]">{roleLabel}</p> : null}
          <button
            type="button"
            onClick={onSignOut}
            className="mt-1 flex h-8 w-full items-center rounded-md px-1.5 text-left text-[13px] font-medium text-[var(--rail-soft)] outline-none hover:bg-[var(--rail-hover)] hover:text-[var(--rail-ink)] focus-visible:ring-2 focus-visible:ring-[var(--rail-ink)]"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-14 shrink-0 items-center gap-2 border-b border-[var(--line)] px-3 md:gap-3 md:px-5">
          <button
            type="button"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-[var(--ink)] outline-none hover:bg-[var(--quiet-hover)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((current) => !current)}
          >
            <ShellIcon name={open ? "close" : "menu"} />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-[15px] font-medium tracking-[-0.02em]">{title}</h1>
            {note ? <p className="text-[12px] text-[var(--ink-soft)] sm:hidden">{note}</p> : null}
          </div>
          {note ? <p className="hidden shrink-0 text-[13px] text-[var(--ink-soft)] sm:block">{note}</p> : null}
          <div className="ml-auto shrink-0">{action}</div>
        </header>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

function ShellIcon({ name }: { name: ShellNavItem["icon"] | "menu" | "close" }) {
  const path = {
    home: "M2.8 7.2 8 3.1l5.2 4.1V13H10V9.2H6V13H2.8V7.2Z",
    products: "M3.2 4.2h9.6M3.2 8h9.6M3.2 11.8h9.6",
    menu: "M3 4.5h10M3 8h10M3 11.5h10",
    close: "M4 4.5 12 12.5M12 4.5 4 12.5",
  }[name];
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" className="shrink-0">
      <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

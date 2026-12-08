"use client";

import { usePathname } from "next/navigation";
import { AppShell, type ShellNavItem } from "@/shared/ui/app-shell";
import { roleLabel, type Role } from "@/shared/domain/role";

export function CatalogChrome({
  title,
  role,
  note,
  onSignOut,
  action,
  children,
}: {
  title: string;
  role: Role | null;
  note?: string;
  onSignOut: () => void;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const nav: ShellNavItem[] = [
    { href: "/inicio", label: "Inicio", icon: "home", current: pathname === "/inicio" },
    { href: "/products", label: "Productos", icon: "products", current: pathname.startsWith("/products") },
  ];

  return (
    <AppShell title={title} nav={nav} roleLabel={roleLabel(role)} note={note} onSignOut={onSignOut} action={action}>
      {children}
    </AppShell>
  );
}

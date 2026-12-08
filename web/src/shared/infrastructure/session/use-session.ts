"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { canMaintainCatalog, type Role } from "@/shared/domain/role";
import { session } from "@/shared/infrastructure/session/session";

export function useSession() {
  const router = useRouter();
  const [role, setRole] = useState<Role | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = session.read();
    if (!token) {
      router.replace("/");
      return;
    }
    setRole(session.role(token));
    setReady(true);
  }, [router]);

  function signOut() {
    session.clear();
    router.replace("/");
  }

  return { role, ready, signOut, canMaintain: canMaintainCatalog(role) };
}

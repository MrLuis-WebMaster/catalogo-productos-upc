"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/modules/identity/application/use-cases/sign-in";
import { httpSignIn } from "@/modules/identity/infrastructure/adapters/http/sign-in-client";
import { session } from "@/shared/infrastructure/session/session";

export function useSignIn() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(username: string, password: string) {
    try {
      const token = await signIn(httpSignIn, username, password);
      session.write(token);
      router.push("/products");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo iniciar sesión");
    }
  }

  return { error, submit };
}

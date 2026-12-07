"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { api } from "@/modules/catalog/infrastructure/http";
import { session } from "@/modules/identity/infrastructure/session";

export function LoginScreen() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") ?? "");
    const password = String(form.get("password") ?? "");
    try {
      const result = await api<{ accessToken: string }>(
        `/auth/login?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
      );
      session.write(result.accessToken);
      router.push("/products");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo iniciar sesión");
    }
  }

  return (
    <main className="mx-auto flex min-h-full max-w-md flex-col justify-center gap-6 px-4 py-16">
      <div>
        <p className="text-sm font-medium text-teal-800">Catálogo UPC</p>
        <h1 className="text-3xl font-semibold text-slate-900">Iniciar sesión</h1>
      </div>
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        {error ? <Banner>{error}</Banner> : null}
        <Field label="Usuario" name="username" type="email" required />
        <Field label="Contraseña" name="password" type="password" required />
        <Button type="submit">Entrar</Button>
      </form>
    </main>
  );
}

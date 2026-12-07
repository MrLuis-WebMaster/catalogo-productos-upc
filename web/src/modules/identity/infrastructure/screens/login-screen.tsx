"use client";

import { FormEvent } from "react";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { useSignIn } from "@/modules/identity/infrastructure/hooks/use-sign-in";

export function LoginScreen() {
  const signInForm = useSignIn();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") ?? "");
    const password = String(form.get("password") ?? "");
    void signInForm.submit(username, password);
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center gap-8 px-4 py-16">
      <h1 className="text-3xl font-semibold text-[var(--ink)]">Iniciar sesión</h1>
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        {signInForm.error ? <Banner>{signInForm.error}</Banner> : null}
        <Field label="Usuario" name="username" type="email" autoComplete="username" required />
        <Field label="Contraseña" name="password" type="password" autoComplete="current-password" required />
        <Button type="submit" className="w-full" disabled={signInForm.pending}>
          {signInForm.pending ? "Entrando…" : "Entrar"}
        </Button>
      </form>
    </main>
  );
}

"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { useSignIn } from "@/modules/identity/infrastructure/hooks/use-sign-in";

type Missing = { username?: string; password?: string };

export function LoginScreen() {
  const signInForm = useSignIn();
  const formRef = useRef<HTMLFormElement>(null);
  const [missing, setMissing] = useState<Missing>({});

  useEffect(() => {
    if (!signInForm.error || !formRef.current) return;
    const name = signInForm.error.toLowerCase().includes("contraseña") ? "password" : "username";
    const field = formRef.current.elements.namedItem(name);
    if (field instanceof HTMLInputElement) field.focus();
  }, [signInForm.error]);

  function edit(field: keyof Missing) {
    if (signInForm.error) signInForm.dismiss();
    setMissing((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const usernameInput = form.elements.namedItem("username");
    const passwordInput = form.elements.namedItem("password");
    const username = usernameInput instanceof HTMLInputElement ? usernameInput.value.trim() : "";
    const password = passwordInput instanceof HTMLInputElement ? passwordInput.value : "";
    if (usernameInput instanceof HTMLInputElement) usernameInput.value = username;

    const next: Missing = {
      username: username ? undefined : "Escribe el usuario.",
      password: password ? undefined : "Escribe la contraseña.",
    };
    setMissing(next);
    if (next.username && usernameInput instanceof HTMLInputElement) {
      usernameInput.focus();
      return;
    }
    if (next.password && passwordInput instanceof HTMLInputElement) {
      passwordInput.focus();
      return;
    }
    void signInForm.submit(username, password);
  }

  return (
    <main className="grid min-h-svh md:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="bg-[var(--rail)] px-6 py-8 text-[var(--rail-ink)] md:flex md:flex-col md:px-8 md:py-10">
        <p className="text-lg font-medium tracking-[-0.03em]">Catálogo</p>
        <p className="mt-3 max-w-[16rem] text-[13px] leading-5 text-[var(--rail-soft)]">
          Consulta y mantenimiento del catálogo UPC.
        </p>
      </aside>
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">
          <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[var(--ink)]">Iniciar sesión</h1>
          <p className="mt-2 text-[13px] text-[var(--ink-soft)]">Entra con tu usuario del catálogo.</p>
          <form
            ref={formRef}
            className="mt-8 flex flex-col gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"
            noValidate
            aria-busy={signInForm.pending || undefined}
            onSubmit={onSubmit}
          >
            {signInForm.error ? <Banner>{signInForm.error}</Banner> : null}
            <Field
              label="Usuario"
              name="username"
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              required
              disabled={signInForm.pending}
              error={missing.username}
              onChange={() => edit("username")}
            />
            <Field
              label="Contraseña"
              name="password"
              type="password"
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              disabled={signInForm.pending}
              error={missing.password}
              onChange={() => edit("password")}
            />
            <Button type="submit" className="w-full" disabled={signInForm.pending} aria-busy={signInForm.pending || undefined}>
              {signInForm.pending ? "Entrando…" : "Entrar"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}

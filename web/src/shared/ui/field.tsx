"use client";

import { useState, type FocusEvent, type KeyboardEvent } from "react";

function describedBy(id: string | undefined, error?: string, capsLock?: boolean) {
  const ids = [error && id ? `${id}-error` : "", capsLock && id ? `${id}-caps` : ""].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

function controlClass(invalid: boolean, roomForAction: boolean) {
  return [
    "h-9 w-full rounded-md border bg-[var(--field)] px-3 text-[13px] text-[var(--ink)] outline-none",
    "focus-visible:ring-2 focus-visible:ring-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50",
    invalid ? "border-[var(--danger)]" : "border-[var(--line)]",
    roomForAction ? "pr-11" : "",
  ].join(" ");
}

function PasswordMark({ concealed }: { concealed: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {concealed ? (
        <>
          <path
            d="M1.5 8c1.6-2.6 3.8-4 6.5-4s4.9 1.4 6.5 4c-1.6 2.6-3.8 4-6.5 4s-4.9-1.4-6.5-4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.5" />
        </>
      ) : (
        <>
          <path d="M2.2 3.2 13.8 12.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M6.2 4.4A8 8 0 0 1 8 4c2.7 0 4.9 1.4 6.5 4-.5.8-1.1 1.5-1.8 2.1M3.1 6.1C2.3 6.8 1.8 7.4 1.5 8c1.6 2.6 3.8 4 6.5 4 .8 0 1.5-.1 2.2-.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export function Field({
  label,
  error,
  id,
  className = "",
  type,
  onKeyDown,
  onKeyUp,
  onFocus,
  onBlur,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const fieldId = id ?? (typeof props.name === "string" ? props.name : undefined);
  const isPassword = type === "password";
  const [revealed, setRevealed] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const revealLabel = revealed ? "Ocultar contraseña" : "Mostrar contraseña";

  function trackCaps(event: KeyboardEvent<HTMLInputElement> | FocusEvent<HTMLInputElement>) {
    if (!isPassword) return;
    const native = event.nativeEvent as { getModifierState?: (key: string) => boolean };
    const read = typeof event.getModifierState === "function" ? event.getModifierState.bind(event) : native.getModifierState?.bind(native);
    if (!read) return;
    setCapsLock(read("CapsLock"));
  }

  const input = (
    <input
      {...props}
      id={fieldId}
      type={isPassword && revealed ? "text" : type}
      spellCheck={isPassword ? false : props.spellCheck}
      className={`${controlClass(Boolean(error), isPassword)} ${className}`}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(fieldId, error, capsLock)}
      onKeyDown={(event) => {
        trackCaps(event);
        onKeyDown?.(event);
      }}
      onKeyUp={(event) => {
        trackCaps(event);
        onKeyUp?.(event);
      }}
      onFocus={(event) => {
        trackCaps(event);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setCapsLock(false);
        onBlur?.(event);
      }}
    />
  );

  return (
    <div className="flex flex-col gap-1.5 text-[13px] text-[var(--ink-soft)]">
      <label htmlFor={fieldId}>{label}</label>
      {isPassword ? (
        <div className="relative">
          {input}
          <button
            type="button"
            className="absolute top-1/2 right-0.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[var(--ink-soft)] outline-none hover:bg-[var(--quiet-hover)] hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] disabled:opacity-50"
            aria-label={revealLabel}
            aria-pressed={revealed}
            aria-controls={fieldId}
            title={revealLabel}
            disabled={props.disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setRevealed((current) => !current)}
          >
            <PasswordMark concealed={!revealed} />
          </button>
        </div>
      ) : (
        input
      )}
      {error ? (
        <span id={fieldId ? `${fieldId}-error` : undefined} className="text-[var(--danger)]">
          {error}
        </span>
      ) : null}
      {capsLock ? (
        <span id={fieldId ? `${fieldId}-caps` : undefined} aria-live="polite">
          Bloq Mayús está activo.
        </span>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  error,
  hint,
  id,
  className = "",
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; hint?: string }) {
  const fieldId = id ?? (typeof props.name === "string" ? props.name : undefined);
  return (
    <div className="flex flex-col gap-1.5 text-[13px] text-[var(--ink-soft)]">
      <label htmlFor={fieldId}>{label}</label>
      <select
        {...props}
        id={fieldId}
        className={`${controlClass(Boolean(error), false)} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, error)}
      >
        {children}
      </select>
      {error ? (
        <span id={fieldId ? `${fieldId}-error` : undefined} className="text-[var(--danger)]">
          {error}
        </span>
      ) : hint ? (
        <span>{hint}</span>
      ) : null}
    </div>
  );
}

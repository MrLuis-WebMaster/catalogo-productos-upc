function describedBy(id: string | undefined, error?: string) {
  return error && id ? `${id}-error` : undefined;
}

export function Field({
  label,
  error,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const fieldId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1 text-sm text-[var(--ink-soft)]" htmlFor={fieldId}>
      {label}
      <input
        {...props}
        id={fieldId}
        className="min-h-11 rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, error)}
      />
      {error ? (
        <span id={fieldId ? `${fieldId}-error` : undefined} className="text-[var(--danger)]">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function SelectField({
  label,
  error,
  hint,
  id,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; hint?: string }) {
  const fieldId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1 text-sm text-[var(--ink-soft)]" htmlFor={fieldId}>
      {label}
      <select
        {...props}
        id={fieldId}
        className="min-h-11 rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
        <span className="text-[var(--ink-soft)]">{hint}</span>
      ) : null}
    </label>
  );
}

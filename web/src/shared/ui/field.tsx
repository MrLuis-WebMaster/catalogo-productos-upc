export function Field({
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-slate-700">
      {label}
      <input className="rounded-md border border-slate-300 px-3 py-2 text-slate-900" {...props} />
      {error ? <span className="text-rose-700">{error}</span> : null}
    </label>
  );
}

export function SelectField({
  label,
  error,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-slate-700">
      {label}
      <select className="rounded-md border border-slate-300 px-3 py-2 text-slate-900" {...props}>
        {children}
      </select>
      {error ? <span className="text-rose-700">{error}</span> : null}
    </label>
  );
}

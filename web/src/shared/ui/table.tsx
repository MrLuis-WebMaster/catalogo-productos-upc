export function Table({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="max-h-[70vh] overflow-auto rounded-lg border border-[var(--line)] bg-[var(--surface)]">
      <table className="min-w-full border-separate border-spacing-0 text-left text-sm" aria-label={label}>
        {children}
      </table>
    </div>
  );
}

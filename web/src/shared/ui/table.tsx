export function Table({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
  return (
    <div className={`overflow-auto rounded-lg border border-[var(--line)] bg-[var(--surface)] ${className}`}>
      <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-left text-[13px]" aria-label={label}>
        {children}
      </table>
    </div>
  );
}

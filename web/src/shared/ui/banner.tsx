export function Banner({ children, tone = "error" }: { children: React.ReactNode; tone?: "error" | "status" }) {
  const tones = {
    error: "bg-[var(--danger-soft)] text-[var(--danger)]",
    status: "bg-[var(--status-soft)] text-[var(--status-ink)]",
  };
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-md px-3 py-2 text-[13px] ${tones[tone]}`}>
      {children}
    </p>
  );
}

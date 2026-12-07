export function Button({
  children,
  tone = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "primary" | "quiet" | "danger" }) {
  const tones = {
    primary: "bg-teal-800 text-white hover:bg-teal-900",
    quiet: "bg-white text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50",
    danger: "bg-rose-700 text-white hover:bg-rose-800",
  };
  return (
    <button className={`rounded-md px-3 py-2 text-sm font-medium ${tones[tone]} disabled:opacity-50`} {...props}>
      {children}
    </button>
  );
}

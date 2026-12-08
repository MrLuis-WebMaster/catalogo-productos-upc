const tones = {
  primary: "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]",
  quiet: "bg-[var(--surface)] text-[var(--ink)] ring-1 ring-[var(--line)] hover:bg-[var(--quiet-hover)]",
  danger: "bg-[var(--danger-fill)] text-[var(--danger-ink)] hover:bg-[var(--danger-fill-hover)]",
};

export function buttonClass(tone: keyof typeof tones = "primary", className = "") {
  return `inline-flex h-8 items-center justify-center rounded-md px-3 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]} ${className}`;
}

export function Button({
  children,
  tone = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof tones }) {
  return (
    <button className={buttonClass(tone, className)} {...props}>
      {children}
    </button>
  );
}

export function SectionLabel({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 ${tone === "light" ? "bg-sienna" : "bg-accent"}`}
      />
      <span
        className={`font-mono text-[11px] tracking-[0.02em] ${
          tone === "light" ? "text-ink-muted" : "text-muted"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

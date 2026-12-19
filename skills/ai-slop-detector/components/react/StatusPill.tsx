// status-pill. Purpose, content, states and a11y notes: ../html/status-pill.html
export type Tone = "neutral" | "running" | "positive" | "warning" | "negative";

const tones: Record<Tone, string> = {
  neutral: "bg-muted-foreground/12 text-foreground-secondary [--dot:var(--muted-foreground)]",
  running: "bg-foreground-secondary/12 text-foreground-secondary [--dot:var(--foreground-secondary)]",
  positive: "bg-success/12 text-success [--dot:var(--success)]",
  warning: "bg-warning/12 text-warning [--dot:var(--warning)]",
  negative: "bg-destructive/12 text-destructive [--dot:var(--destructive)]",
};

const pulse = "animate-pulse motion-reduce:animate-none"; // Live work in progress, on purpose. scan:ignore

/** The word carries the meaning; color and dot only repeat it. */
export function StatusPill({ tone = "neutral", children }: { tone?: Tone; children: string }) {
  return (
    <span className={`inline-flex h-6 items-center gap-2 whitespace-nowrap rounded-full px-2 text-sm font-medium ${tones[tone]}`}>
      <span aria-hidden className={`size-1.5 rounded-full bg-[var(--dot)] ${tone === "running" ? pulse : ""}`} />
      {children}
    </span>
  );
}

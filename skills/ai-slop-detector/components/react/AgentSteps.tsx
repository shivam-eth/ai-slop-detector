"use client";
// agent-steps. Purpose, content, states and a11y notes: ../html/agent-steps.html
import { useEffect, useState } from "react";
import { Check, Circle, Loader2, Square, X } from "lucide-react";

export type Step = {
  id: string;
  /** What the agent did, from its tool call, in the past tense: "Read payment history for 2 customers". */
  name: string;
  /** The same step while it runs: "Reading payment history for 2 customers". */
  doing: string;
  state: "pending" | "running" | "done" | "failed" | "stopped";
  /** Tool input and output, or the failure reason. */
  detail?: string;
  startedAt?: number;
  endedAt?: number;
};

const words = { pending: "not started", running: "in progress", done: "done", failed: "failed", stopped: "stopped" };

export function AgentSteps({ title, steps, onStop, stopped = false }: { title: string; steps: Step[]; onStop?: () => void; stopped?: boolean }) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [now, setNow] = useState(() => Date.now());
  const running = steps.some((s) => s.state === "running");

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(t);
  }, [running]);

  const lastDone = [...steps].reverse().find((s) => s.state === "done");
  const toggle = (id: string) => setOpenIds((o) => { const s = new Set(o); if (s.has(id)) s.delete(id); else s.add(id); return s; });

  return (
    <section aria-label={title} className="grid gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium text-foreground">
      <div className="flex items-center justify-between gap-3">
        <p className="text-base">{title}</p>
        {onStop && (
          <button type="button" aria-disabled={stopped || !running} onClick={() => { if (!stopped && running) onStop(); }} className="h-7 rounded-sm border border-input bg-card px-3 aria-disabled:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {stopped ? "Stopped" : "Stop"}
          </button>
        )}
      </div>
      <ol className="grid gap-1">
        {steps.map((s) => {
          const secs = s.startedAt ? (((s.endedAt ?? now) - s.startedAt) / 1000).toFixed(1) : "";
          const open = openIds.has(s.id);
          return (
            <li key={s.id} className="grid grid-cols-[20px_1fr_auto] items-start gap-2">
              <span className={`grid size-5 place-items-center ${s.state === "done" ? "text-success" : s.state === "failed" ? "text-destructive" : "text-muted-foreground"}`}>
                {s.state === "done" && <Check className="size-3.5" aria-hidden />}
                {s.state === "failed" && <X className="size-3.5" aria-hidden />}
                {s.state === "running" && <Loader2 className="size-3 animate-spin motion-reduce:animate-none motion-reduce:opacity-50" aria-hidden />}
                {s.state === "pending" && <Circle className="size-3" aria-hidden />}
                {s.state === "stopped" && <Square className="size-3 fill-current" aria-hidden />}
              </span>
              <button type="button" aria-expanded={open} disabled={!s.detail} onClick={() => toggle(s.id)} className={`text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${s.state === "pending" || s.state === "stopped" ? "text-muted-foreground" : ""}`} aria-controls={`${s.id}-detail`}>
                {s.state === "done" ? s.name : s.doing}
                <span className="sr-only">, {words[s.state]}</span>
              </button>
              <span className="tabular-nums text-muted-foreground">{secs && `${secs}s`}</span>
              {open && s.detail && (
                <pre id={`${s.id}-detail`} className="col-span-2 col-start-2 mb-2 mt-1 whitespace-pre-wrap rounded-sm bg-muted px-3 py-2 font-mono text-sm text-foreground-secondary">{s.detail}</pre>
              )}
            </li>
          );
        })}
      </ol>
      <p role="status" aria-live="polite" className="sr-only">{stopped ? "Stopped." : lastDone ? `${lastDone.name}.` : ""}</p>
    </section>
  );
}

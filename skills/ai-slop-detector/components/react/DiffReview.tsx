"use client";
// diff-review. Purpose, content, states and a11y notes: ../html/diff-review.html
import { useState } from "react";

export type DiffLine = { kind: "same" | "add" | "del"; n: number; text: string };
export type Hunk = { id: string; name: string; why: string; lines: DiffLine[] };

export function DiffReview({ file, hunks, onApply }: { file: string; hunks: Hunk[]; onApply: (acceptedIds: string[]) => void }) {
  const [verdict, setVerdict] = useState<Record<string, "accepted" | "rejected">>({});
  const [applied, setApplied] = useState(false);
  const done = Object.keys(verdict).length;
  const ok = hunks.filter((h) => verdict[h.id] === "accepted").map((h) => h.id);
  const sign = { same: " ", add: "+", del: "-" } as const;
  const row = { same: "", add: "bg-success/12", del: "bg-destructive/12" } as const;
  const signColor = { same: "text-muted-foreground", add: "text-success", del: "text-destructive" } as const;

  return (
    <section aria-label="Suggested changes" className="grid gap-3 text-sm font-medium text-foreground">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono">{file}</span>
        <span aria-live="polite" className="tabular-nums text-muted-foreground">
          {applied ? `Changes applied to ${file}` : `${done} of ${hunks.length} reviewed`}
        </span>
      </div>
      {hunks.map((h) => (
        <div key={h.id} className={`overflow-hidden rounded-lg border border-border bg-card transition-opacity ${verdict[h.id] === "rejected" ? "opacity-60" : ""}`}>
          <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2 text-foreground-secondary">
            <span>{h.why}</span>
            <span className="flex shrink-0 gap-1">
              {(["accepted", "rejected"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={verdict[h.id] === v}
                  aria-label={`${v === "accepted" ? "Accept" : "Reject"} change: ${h.name}`}
                  onClick={() => setVerdict((o) => ({ ...o, [h.id]: v }))}
                  className="h-7 rounded-sm border border-input bg-card px-3 text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {v === "accepted" ? "Accept" : "Reject"}
                </button>
              ))}
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-sm">
            {h.lines.map((l, i) => (
              <div key={i} className={`grid grid-cols-[40px_20px_1fr] whitespace-pre pr-3 ${row[l.kind]}`}>
                <span className="select-none pr-2 text-right text-muted-foreground">{l.n}</span>
                <span className={`select-none ${signColor[l.kind]}`}>
                  {sign[l.kind]}
                  {l.kind !== "same" && <span className="sr-only">{l.kind === "add" ? "added" : "removed"}</span>}
                </span>
                <span>{l.text}</span>
              </div>
            ))}
          </pre>
        </div>
      ))}
      <button
        type="button"
        disabled={applied || done < hunks.length || ok.length === 0}
        onClick={() => { onApply(ok); setApplied(true); }}
        className="h-9 justify-self-start rounded-md bg-primary px-4 text-base text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        {applied ? "Applied" : ok.length ? `Apply ${ok.length} accepted change${ok.length > 1 ? "s" : ""}` : "Apply accepted changes"}
      </button>
    </section>
  );
}

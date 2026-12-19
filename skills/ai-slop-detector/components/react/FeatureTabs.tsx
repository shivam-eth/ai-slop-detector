"use client";
// feature-tabs. Purpose, content, states and a11y notes: ../html/feature-tabs.html
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type Feature = { name: string; outcome: string; view: ReactNode };

export function FeatureTabs({ features, label }: { features: Feature[]; label: string }) {
  const base = useId();
  const [cur, setCur] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const key = (e: KeyboardEvent, i: number) => {
    const n = features.length;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const k = (next + n) % n;
    setCur(k);
    tabs.current[k]?.focus();
  };

  return (
    <section className="grid max-w-5xl items-start gap-8 text-base font-medium text-foreground md:grid-cols-[4fr_7fr]">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="grid gap-1">
        {features.map((f, i) => (
          <button
            key={f.name}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`${base}-t${i}`}
            aria-controls={`${base}-p${i}`}
            aria-selected={cur === i}
            tabIndex={cur === i ? 0 : -1}
            onClick={() => setCur(i)}
            onKeyDown={(e) => key(e, i)}
            className={`grid gap-1 border-l-2 px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${cur === i ? "border-foreground text-foreground" : "border-border text-muted-foreground"}`}
          >
            {f.name}
            <span className={`text-sm ${cur === i ? "text-foreground-secondary" : ""}`}>{f.outcome}</span>
          </button>
        ))}
      </div>
      {features.map((f, i) => (
        <div
          key={f.name}
          role="tabpanel"
          id={`${base}-p${i}`}
          aria-labelledby={`${base}-t${i}`}
          tabIndex={0}
          hidden={cur !== i}
          className="min-h-70 rounded-lg border border-border bg-card p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {f.view}
        </div>
      ))}
    </section>
  );
}

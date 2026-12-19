"use client";
// kpi-strip. Purpose, content, states and a11y notes: ../html/kpi-strip.html
import { useId, useState } from "react";

export type Kpi = {
  label: string;
  /** Formatted figure with its unit: "€48,210", "18 days". */
  value: string;
  /** Change in words with its comparison: "Up 12.4% on November (€42,890)". Compute it from the data. */
  change?: string;
  /** One line on what the figure counts. */
  definition: string;
};

export function KpiStrip({ items, label, staticCaption = false }: { items: Kpi[]; label: string; staticCaption?: boolean }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);

  if (staticCaption) {
    // Decks, PDFs and screenshots: no hover, so the detail becomes a caption under the strip.
    return (
      <figure className="grid gap-2">
        <Strip items={items} label={label} />
        <figcaption className="text-sm text-foreground-secondary">
          {items.map((k) => `${k.label}: ${[k.change, k.definition].filter(Boolean).join(". ")}`).join(" ")}
        </figcaption>
      </figure>
    );
  }

  return <Strip items={items} label={label} base={base} open={open} setOpen={setOpen} />;
}

function Strip({ items, label, base, open, setOpen }: { items: Kpi[]; label: string; base?: string; open?: number | null; setOpen?: (i: number | null) => void }) {
  return (
    <div role="list" aria-label={label} className="grid grid-cols-1 rounded-lg border border-border bg-card text-base font-medium text-foreground sm:grid-flow-col sm:auto-cols-fr">
      {items.map((k, i) => {
        const id = base ? `${base}-${i}` : undefined;
        return (
          <div
            key={k.label}
            role="listitem"
            tabIndex={base ? 0 : undefined}
            aria-describedby={id}
            onClick={() => setOpen?.(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === "Escape") { setOpen?.(null); e.currentTarget.dataset.hide = ""; } }}
            onBlur={(e) => { delete e.currentTarget.dataset.hide; }}
            onMouseLeave={(e) => { delete e.currentTarget.dataset.hide; }}
            className="group relative grid gap-1 border-t border-border px-5 py-4 outline-none first:border-t-0 focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:border-l sm:border-t-0 sm:first:border-l-0"
          >
            <span className="text-xl tabular-nums">{k.value}</span>
            <span className="text-sm text-foreground-secondary">{k.label}</span>
            {base && (
              <span
                id={id}
                role="tooltip"
                className={`pointer-events-none absolute left-3 top-full z-10 mt-2 w-max max-w-60 rounded-md bg-foreground px-3 py-2 text-sm text-background transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-data-hide:opacity-0 ${open === i ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
              >
                {k.change && <span className="font-semibold">{k.change}. </span>}
                {k.definition}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

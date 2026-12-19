"use client";
// bulk-action-bar. Purpose, content, states and a11y notes: ../html/bulk-action-bar.html
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type BulkAction<T> = { label: string; run: (rows: T[]) => void };

export function BulkList<T extends { id: string }>({
  rows,
  columns,
  actions,
  label,
  hint,
}: {
  rows: T[];
  /** Header text, track size and cell renderer per column. Mark number columns as numeric. */
  columns: { key: string; header: string; cell: (row: T) => ReactNode; numeric?: boolean; width?: string }[];
  /** Four or fewer. Put the rest in a menu. */
  actions: BulkAction<T>[];
  /** What the rows are, for "Select all invoices". */
  label: string;
  /** Shown in the space the bar uses: "Select invoices to send reminders or export them." */
  hint: string;
}) {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const all = useRef<HTMLInputElement>(null);
  const tools = useRef<(HTMLButtonElement | null)[]>([]);
  // Count only rows that still exist, so removed rows never inflate the selection.
  const chosen = rows.filter((r) => picked.has(r.id));
  const n = chosen.length;

  useEffect(() => {
    if (all.current) all.current.indeterminate = n > 0 && n < rows.length;
  }, [n, rows.length]);

  const toggle = (id: string) => setPicked((p) => { const s = new Set(p); if (s.has(id)) s.delete(id); else s.add(id); return s; });
  const clear = () => { setPicked(new Set()); all.current?.focus(); };
  const toolKeys = (e: KeyboardEvent, i: number) => {
    const count = actions.length + 1;
    const k = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: count - 1 } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    tools.current[(k + count) % count]?.focus();
  };
  // One grid for header and rows (rows use subgrid), so columns line up whatever the content.
  // Edge tracks hold the side padding, so subgrid rows can keep a full-width hover color.
  const template = `4px 24px ${columns.map((c) => c.width ?? (c.numeric ? "auto" : "minmax(0, 1fr)")).join(" ")} 4px`;

  return (
    <div
      onKeyDown={(e) => { if (e.key === "Escape" && n) clear(); }}
      className="relative overflow-hidden rounded-lg border border-border bg-card text-base font-medium text-foreground"
    >
      <div className="grid gap-x-3" style={{ gridTemplateColumns: template }}>
        <div className="col-span-full grid min-h-11 grid-cols-subgrid items-center text-sm text-muted-foreground">
          <input
            ref={all}
            type="checkbox"
            aria-label={`Select all ${label}`}
            checked={n === rows.length && n > 0}
            onChange={(e) => setPicked(e.target.checked ? new Set(rows.map((r) => r.id)) : new Set())}
            className="col-start-2 size-4 accent-primary"
          />
          {columns.map((c) => <span key={c.key} className={c.numeric ? "text-right" : ""}>{c.header}</span>)}
        </div>
        {rows.map((r) => (
          <label key={r.id} className={`col-span-full grid min-h-11 cursor-pointer grid-cols-subgrid items-center border-t border-border hover:bg-muted ${picked.has(r.id) ? "bg-muted" : ""}`}>
            <input type="checkbox" checked={picked.has(r.id)} onChange={() => toggle(r.id)} className="col-start-2 size-4 accent-primary" />
            {columns.map((c) => (
              <span key={c.key} className={c.numeric ? "text-right text-sm tabular-nums text-foreground-secondary" : "min-w-0 truncate"}>{c.cell(r)}</span>
            ))}
          </label>
        ))}
      </div>
      {/* The bar's space holds a hint while nothing is selected, so it never covers a row. */}
      <p className="flex h-14 items-center border-t border-border px-4 text-sm text-muted-foreground">{hint}</p>
      <p role="status" aria-live="polite" className="sr-only">{n ? `${n} of ${rows.length} selected. Bulk actions available.` : ""}</p>
      <div
        role="toolbar"
        aria-label="Bulk actions"
        className={`absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-md bg-foreground py-2 pl-4 pr-2 text-sm text-background shadow-lg transition duration-200 ${n ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-4 opacity-0"}`}
      >
        <span className="mr-auto tabular-nums">{n ? `${n} of ${rows.length} selected` : ""}</span>
        {[...actions.map((a) => ({ label: a.label, run: () => a.run(chosen) })), { label: "Clear", run: clear }].map((a, i) => (
          <button
            key={a.label}
            ref={(el) => { tools.current[i] = el; }}
            type="button"
            tabIndex={i === 0 ? 0 : -1}
            onClick={a.run}
            onKeyDown={(e) => toolKeys(e, i)}
            className="h-7 rounded-sm px-3 hover:bg-background/20 focus-visible:outline-2 focus-visible:outline-background"
          >
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

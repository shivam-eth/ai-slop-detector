"use client";
// uptime-strip. Purpose, content, states and a11y notes: ../html/uptime-strip.html
import { useRef, useState, type KeyboardEvent } from "react";

/** uptime is 0-100, or null for days before monitoring began. */
export type Day = { date: Date; uptime: number | null; incident?: string };

const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const level = (u: number | null) => (u === null ? "bg-muted" : u < 99 ? "bg-destructive" : u < 100 ? "bg-warning" : "bg-success");

export function UptimeStrip({ service, days }: { service: string; days: Day[] }) {
  const [tip, setTip] = useState("Hover, tap or use the arrow keys to see a day.");
  const [focus, setFocus] = useState(days.length - 1);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent, i: number) => {
    const k = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: days.length - 1 } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const to = Math.max(0, Math.min(days.length - 1, k));
    setFocus(to);
    refs.current[to]?.focus();
  };
  // The headline figure is computed from the same bars, so the two always agree.
  const known = days.filter((d) => d.uptime !== null);
  const avg = known.reduce((s, d) => s + (d.uptime ?? 0), 0) / Math.max(known.length, 1);
  const describe = (d: Day) =>
    d.uptime === null ? `${fmt(d.date)}: no data, monitoring had not started` : `${fmt(d.date)}: ${d.uptime.toFixed(2)}%${d.incident ? `, ${d.incident}` : ", no incidents"}`;

  return (
    <div className="grid gap-3 rounded-lg border border-border bg-card p-5 text-base font-medium text-foreground">
      <div className="flex flex-wrap justify-between gap-2">
        <span>{service}</span>
        <span className="text-sm tabular-nums text-foreground-secondary">
          {known.length ? `${avg.toFixed(2)}% uptime over ${known.length} days` : "No data yet"}
        </span>
      </div>
      {/* One tab stop; arrow keys move between days. Bars stay 6px or wider and scroll when narrow. */}
      <div className="overflow-x-auto py-1">
      <div role="group" aria-label="Daily uptime. Use the arrow keys to move between days." className="flex h-8" style={{ minWidth: days.length * 6 }}>
        {days.map((d, i) => (
          <button
            key={d.date.toISOString()}
            ref={(el) => { refs.current[i] = el; }}
            tabIndex={i === focus ? 0 : -1}
            onKeyDown={(e) => keys(e, i)}
            type="button"
            aria-label={describe(d)}
            onMouseEnter={() => setTip(describe(d))}
            onFocus={() => setTip(describe(d))}
            onClick={() => setTip(describe(d))}
            className={`min-w-1.5 flex-1 rounded-[3px] border-r-2 border-card bg-clip-padding focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring hover:outline-2 hover:outline-ring ${level(d.uptime)}`}
          />
        ))}
      </div>
      </div>
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{days.length} days ago{known[0] && known.length < days.length ? `, monitoring from ${fmt(known[0].date)}` : ""}</span>
        <span>Today</span>
      </div>
      <p aria-live="polite" className="min-h-5 text-sm tabular-nums text-foreground-secondary">{tip}</p>
    </div>
  );
}

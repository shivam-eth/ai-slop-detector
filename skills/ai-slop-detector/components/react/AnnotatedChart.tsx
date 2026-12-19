"use client";
// annotated-chart. Purpose, content, states and a11y notes: ../html/annotated-chart.html
// No chart library: one series, drawn in SVG at its real width so text stays 14px. In a project
// with a chart library, keep these rules and build it there: takeaway title, end label, one
// annotation, keyboard readout, a data table.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export function AnnotatedChart({
  title,
  subtitle,
  points,
  unit = "",
  note,
  format = (v) => `${unit}${v.toLocaleString("en-GB")}`,
  tick = (v) => `${unit}${Math.round(v / 1000)}k`,
}: {
  /** The takeaway, not the metric name: "Collections rose 39% after card payments went live". */
  title: string;
  subtitle: string;
  /** At least three points. With fewer, the chart shows the numbers instead of a line. */
  points: [label: string, value: number][];
  unit?: string;
  note?: { at: string; text: string };
  format?: (v: number) => string;
  tick?: (v: number) => string;
}) {
  const box = useRef<HTMLElement>(null);
  const [W, setW] = useState(680);
  const [cur, setCur] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { if (e) setW(Math.max(280, Math.round(e.contentRect.width))); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const head = (
    <div>
      <p>{title}</p>
      <p className="text-sm text-foreground-secondary">{subtitle}</p>
    </div>
  );
  const frame = "m-0 grid min-w-0 gap-4 rounded-lg border border-border bg-card p-5 text-base font-medium text-foreground";

  if (points.length < 3) {
    // Two points are a comparison, not a trend: show the numbers and the change.
    const [a, b] = points;
    return (
      <figure ref={box} className={frame}>
        {head}
        {a && b ? (
          <p className="tabular-nums">
            {a[0]} {format(a[1])}, {b[0]} {format(b[1])}
            {a[1] !== 0 && <span className="text-foreground-secondary"> ({b[1] >= a[1] ? "+" : ""}{(((b[1] - a[1]) / a[1]) * 100).toFixed(1)}%)</span>}
          </p>
        ) : (
          <p className="text-foreground-secondary">{a ? `${a[0]}: ${format(a[1])}` : "No data for this period."}</p>
        )}
      </figure>
    );
  }

  const H = 240, T = 16, B = 32, L = 48, R = W < 480 ? 64 : 72;
  const vals = points.map((p) => p[1]);
  const max = Math.max(...vals), min = Math.min(...vals);
  const step = 10 ** Math.floor(Math.log10(Math.max(Math.abs(max), 1))) / 2;
  const lo = Math.floor((min * 0.9) / step) * step;
  const hi = Math.max(Math.ceil(max / step) * step, lo + step);
  const every = (hi - lo) / step > 5 ? step * 2 : step;
  const first = Math.ceil(lo / every) * every;
  const ticks = Array.from({ length: Math.floor((hi - first) / every) + 1 }, (_, k) => first + k * every);
  const last = points.length - 1;
  const x = (i: number) => L + (i * (W - L - R)) / last;
  const y = (v: number) => T + ((hi - v) * (H - T - B)) / (hi - lo);
  const noteAt = note ? points.findIndex((p) => p[0] === note.at) : -1;
  const lastPoint = points[last] as [string, number];
  const narrow = W < 480;

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCur(Math.max(0, Math.min(last, Math.round(((e.clientX - r.left - L) / (W - L - R)) * last))));
  };
  const key = (e: KeyboardEvent<SVGSVGElement>) => {
    const k = ({ ArrowRight: (cur ?? last) + 1, ArrowLeft: (cur ?? last) - 1, Home: 0, End: last } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    setCur(Math.max(0, Math.min(last, k)));
  };
  const readout = (i: number) => {
    const p = points[i], prev = points[i - 1];
    if (!p) return "";
    if (!prev || prev[1] === 0) return `${p[0]}: ${format(p[1])}`;
    const pct = ((p[1] - prev[1]) / prev[1]) * 100;
    return `${p[0]}: ${format(p[1])} (${pct >= 0 ? "+" : ""}${pct.toFixed(1)}% on ${prev[0]})`;
  };
  const curPoint = cur !== null ? points[cur] : undefined;

  return (
    <figure ref={box} className={frame}>
      {head}
      <div className="min-w-0">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          role="group"
          aria-label={`${title}. From ${format(points[0]?.[1] ?? 0)} in ${points[0]?.[0]} to ${format(lastPoint[1])} in ${lastPoint[0]}. Use the arrow keys, Home and End to read each value.`}
          tabIndex={0}
          onPointerMove={move}
          onPointerLeave={() => setCur(null)}
          onFocus={() => setCur(last)}
          onBlur={() => setCur(null)}
          onKeyDown={key}
          className="block max-w-full overflow-visible rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <g aria-hidden>
            {ticks.map((v) => (
              <g key={v}>
                <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="stroke-border" />
                <text x={L - 8} y={y(v) + 5} textAnchor="end" className="fill-muted-foreground text-sm tabular-nums">{tick(v)}</text>
              </g>
            ))}
            {points.map((p, i) => (!narrow || i % 2 === last % 2) && (
              <text key={p[0]} x={x(i)} y={H - 8} textAnchor="middle" className="fill-muted-foreground text-sm">{p[0]}</text>
            ))}
            {note && noteAt >= 0 && (
              <g>
                <line x1={x(noteAt)} x2={x(noteAt)} y1={T} y2={H - B} strokeDasharray="4 4" className="stroke-muted-foreground" />
                <text x={x(noteAt) - 8} y={T + 14} textAnchor="end" className="fill-foreground-secondary text-sm">{note.text}</text>
              </g>
            )}
            <path d={points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p[1])}`).join("")} fill="none" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" className="stroke-foreground" />
            <circle cx={x(last)} cy={y(lastPoint[1])} r={4} className="fill-foreground" />
            <text x={x(last) + 10} y={y(lastPoint[1]) + 5} className="fill-foreground text-sm tabular-nums">{format(lastPoint[1])}</text>
            {cur !== null && curPoint && (
              <g className="pointer-events-none">
                <line x1={x(cur)} x2={x(cur)} y1={T} y2={H - B} className="stroke-muted-foreground" />
                <circle cx={x(cur)} cy={y(curPoint[1])} r={5} strokeWidth={2} className="fill-card stroke-foreground" />
              </g>
            )}
          </g>
        </svg>
      </div>
      <p aria-live="polite" className="min-h-5 text-sm tabular-nums text-foreground-secondary">{cur !== null ? readout(cur) : ""}</p>
      <details className="text-sm">
        <summary className="cursor-pointer text-foreground-secondary">Show data</summary>
        <table className="mt-2 border-collapse tabular-nums">
          <tbody>
            {points.map((p) => (
              <tr key={p[0]} className="border-b border-border">
                <th scope="row" className="py-1 pr-4 text-left font-medium">{p[0]}</th>
                <td className="py-1 text-right">{format(p[1])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

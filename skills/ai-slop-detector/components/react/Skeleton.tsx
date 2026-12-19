"use client";
// skeleton. Purpose, content, states and a11y notes: ../html/skeleton.html
import { useEffect, useState, type ReactNode } from "react";

/** Waits 300ms before showing anything, so fast loads never flash a skeleton. */
export function Delayed({ children, ms = 300 }: { children: ReactNode; ms?: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), ms); return () => clearTimeout(t); }, [ms]);
  return show ? <>{children}</> : null;
}

const pulse = "animate-pulse motion-reduce:animate-none"; // It means loading, and this is loading. scan:ignore

/** Pass the full size and shape (h-3 w-1/2 rounded-sm, size-8 rounded-full); nothing is set by default, so classes never fight. */
const Bone = ({ className }: { className: string }) => (
  <span className={`block bg-foreground/10 ${pulse} ${className}`} />
);

/** Rows shaped like the real list rows. Match the count and widths to the real layout. */
export function SkeletonRows({ rows = 3, label }: { rows?: number; label: string }) {
  const widths: [string, string][] = [["w-3/5", "w-1/3"], ["w-1/2", "w-1/4"], ["w-2/3", "w-2/5"]];
  return (
    <Delayed>
      <div aria-busy="true" className="rounded-lg border border-border bg-card">
        <span className="sr-only">{label}</span>
        <div aria-hidden>
          {Array.from({ length: rows }, (_, i) => {
            const [a, b] = widths[i % widths.length] ?? ["w-1/2", "w-1/4"];
            return (
              <div key={i} className="grid min-h-14 grid-cols-[32px_1fr_88px] items-center gap-3 border-t border-border px-4 first:border-t-0">
                <Bone className="size-8 rounded-full" />
                <span className="grid gap-2">
                  <Bone className={`h-3 rounded-sm ${a}`} />
                  <Bone className={`h-3 rounded-sm ${b}`} />
                </span>
                <Bone className="h-3 w-full rounded-sm" />
              </div>
            );
          })}
        </div>
      </div>
    </Delayed>
  );
}

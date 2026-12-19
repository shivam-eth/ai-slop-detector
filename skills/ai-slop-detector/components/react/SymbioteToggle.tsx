"use client";
// symbiote-toggle. Opt-in only: purpose, limits and a11y notes in ../html/symbiote-toggle.html
// The effect is Symbiote by Vishal Kaithoju (MIT): copy ../vendor/symbiote.js and symbiote.d.ts
// into the project (or `npm install symbiote-toggle` once published) and fix the import path.
// The site needs a working dark theme on <html> (data-theme="dark", or pass darkClass).
import { useEffect, useRef } from "react";
import { symbiote, type SymbioteOptions } from "../vendor/symbiote.js";

export function SymbioteToggle({ options, label = "Dark mode" }: { options?: SymbioteOptions; label?: string }) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const theme = symbiote(ref.current, options);
    return () => theme.destroy();
    // Attach once; options are read at mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed="false"
      className="relative inline-flex h-11 w-[90px] cursor-pointer items-center rounded-full border border-input bg-muted p-0 text-foreground before:absolute before:left-1 before:top-1 before:h-[34px] before:w-10 before:rounded-full before:bg-card before:shadow-sm before:content-[''] aria-pressed:before:translate-x-10 motion-safe:before:transition-transform motion-safe:before:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className="relative h-5 flex-1">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" className="relative h-5 flex-1">
        <path d="M20.7 13A9 9 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z" />
      </svg>
    </button>
  );
}

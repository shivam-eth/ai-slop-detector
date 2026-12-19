"use client";
// undo-toast. Purpose, content, states and a11y notes: ../html/undo-toast.html
// Usage: wrap the screen in <UndoToastProvider>, then
//   const toast = useUndoToast();
//   toast.show("INV-2041 archived.", () => restore(id), { focusUndo: e.detail === 0 });
// The enter animation uses tw-animate-css (shipped with shadcn); without it the toast appears
// without animating, which is harmless.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type Toast = { id: number; text: string; undo: () => void };
type Api = { show: (text: string, undo: () => void, opts?: { focusUndo?: boolean }) => void; close: () => void };

const Ctx = createContext<Api | null>(null);

export function useUndoToast(): Api {
  const api = useContext(Ctx);
  if (!api) throw new Error("useUndoToast needs an <UndoToastProvider> above it.");
  return api;
}

export function UndoToastProvider({ children, seconds = 6 }: { children: ReactNode; seconds?: number }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const [said, setSaid] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const left = useRef(0);
  const started = useRef(0);
  const paused = useRef(true);
  const undoBtn = useRef<HTMLButtonElement>(null);
  const wantFocus = useRef(false);
  const returnTo = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    paused.current = true;
    // Never leave keyboard focus on a removed element.
    if (undoBtn.current && undoBtn.current === document.activeElement) returnTo.current?.focus();
    setToast(null);
  }, []);
  const start = useCallback(() => {
    if (!paused.current) return;
    paused.current = false;
    started.current = Date.now();
    timer.current = setTimeout(close, left.current);
  }, [close]);
  const pause = useCallback(() => {
    if (paused.current) return;
    paused.current = true;
    clearTimeout(timer.current);
    left.current -= Date.now() - started.current;
  }, []);

  const show = useCallback<Api["show"]>((text, undo, opts) => {
    clearTimeout(timer.current);
    returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    wantFocus.current = Boolean(opts?.focusUndo);
    left.current = seconds * 1000;
    paused.current = true;
    setToast({ id: Date.now(), text, undo });
    setSaid(`${text} Undo is available for ${seconds} seconds.`);
    start();
  }, [seconds, start]);

  useEffect(() => {
    // A keyboard user lands on Undo; a pointer user keeps their place.
    if (toast && wantFocus.current) { wantFocus.current = false; undoBtn.current?.focus(); }
  }, [toast]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // show and close are stable callbacks, so consumers never re-render because of the toast.
  const stable = useMemo<Api>(() => ({ show, close }), [show, close]);

  return (
    <Ctx.Provider value={stable}>
      {children}
      {/* One live region that stays mounted, so screen readers hear every change. */}
      <p role="status" aria-live="polite" className="sr-only">{said}</p>
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        {toast && (
          <div
            key={toast.id}
            onMouseEnter={pause}
            onMouseLeave={(e) => { if (!e.currentTarget.contains(document.activeElement)) start(); }}
            onFocus={pause}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) start(); }}
            className="flex items-center gap-4 rounded-md bg-foreground py-3 pl-4 pr-3 text-sm font-medium text-background shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200 motion-reduce:animate-none"
          >
            <span>{toast.text}</span>
            <button
              ref={undoBtn}
              type="button"
              onClick={() => {
                toast.undo();
                setSaid(`${toast.text.replace(/\.$/, "")}: undone.`);
                clearTimeout(timer.current);
                paused.current = true;
                setToast(null);
                returnTo.current?.focus();
              }}
              className="rounded-sm px-2 py-1 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              Undo
            </button>
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}

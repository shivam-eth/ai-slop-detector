"use client";
// copy-field. Purpose, content, states and a11y notes: ../html/copy-field.html
import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyField({ label, value }: { label: string; value: string }) {
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
      clearTimeout(t.current);
      t.current = setTimeout(() => setState("idle"), 1500);
    } catch {
      // Clipboard blocked: select the text so the person can copy it by hand.
      if (ref.current) {
        const range = document.createRange();
        range.selectNodeContents(ref.current);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(range);
      }
      setState("failed");
    }
  }

  return (
    <div className="grid max-w-lg grid-cols-[minmax(0,1fr)] gap-2 text-base font-medium">
      <span id={id} className="text-sm text-foreground-secondary">{label}</span>
      <div className="flex h-9 items-center gap-2 rounded-md border border-input bg-card pl-3 pr-1">
        <code ref={ref} aria-labelledby={id} className="min-w-0 flex-1 truncate font-mono text-sm">
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-7 items-center gap-1 rounded-sm bg-muted px-2 text-sm transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {state === "copied" ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          {state === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {state === "copied" && "Copied to clipboard."}
        {state === "failed" && "Copy is blocked here. The text is selected: press Ctrl+C or Cmd+C."}
      </p>
    </div>
  );
}

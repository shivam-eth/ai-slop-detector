"use client";
// otp-input. Purpose, content, states and a11y notes: ../html/otp-input.html
import { useEffect, useId, useRef, useState } from "react";

export function OtpInput({
  length = 6,
  sentTo,
  resendAfter = 30,
  onComplete,
  onResend,
}: {
  length?: number;
  /** The masked address or number the code went to. */
  sentTo: string;
  resendAfter?: number;
  /** Resolve to an error message, or null when the code is accepted. */
  onComplete: (code: string) => Promise<string | null>;
  onResend: () => void;
}) {
  const titleId = useId();
  const [digits, setDigits] = useState<string[]>(Array(length).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [left, setLeft] = useState(resendAfter);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const req = useRef(0);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  async function update(next: string[], focus: number) {
    setDigits(next);
    setError(null);
    req.current++;
    refs.current[Math.min(focus, length - 1)]?.focus();
    if (!next.every(Boolean)) return;
    // Ignore a late answer for a code the person has since changed.
    const id = ++req.current;
    const result = await onComplete(next.join(""));
    if (id === req.current) setError(result);
  }

  function fill(from: number, text: string) {
    const got = text.replace(/\D/g, "").slice(0, length - from).split("");
    const next = [...digits];
    got.forEach((d, k) => (next[from + k] = d));
    update(next, from + got.length);
  }

  return (
    <div className="grid max-w-sm gap-3 text-base font-medium text-foreground">
      <div>
        <p id={titleId}>Enter the code we sent</p>
        <p className="text-sm text-foreground-secondary">Sent to {sentTo}.</p>
      </div>
      <fieldset aria-labelledby={titleId} className="flex min-w-0 gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            value={d}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            onChange={(e) => {
              const v = e.target.value;
              if (!v) { const next = [...digits]; next[i] = ""; setDigits(next); return; }
              fill(i, v.length === 2 ? v.slice(-1) : v);
            }}
            onPaste={(e) => { e.preventDefault(); fill(i, e.clipboardData.getData("text")); }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) { e.preventDefault(); const next = [...digits]; next[i - 1] = ""; setDigits(next); refs.current[i - 1]?.focus(); }
              if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
            }}
            className={`h-12 w-11 min-w-0 shrink rounded-md border bg-card text-center text-xl tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${error ? "border-destructive" : "border-input"}`}
          />
        ))}
      </fieldset>
      <p role="status" aria-live="polite" className={`min-h-5 text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}>{error}</p>
      <button
        type="button"
        disabled={left > 0}
        onClick={() => { onResend(); setLeft(resendAfter); }}
        className="justify-self-start text-sm underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline"
      >
        {left > 0 ? `Resend code in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Resend code"}
      </button>
    </div>
  );
}

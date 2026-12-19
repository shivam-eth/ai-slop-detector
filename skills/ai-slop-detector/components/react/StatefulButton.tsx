"use client";
// stateful-button. Purpose, content, states and a11y notes: ../html/stateful-button.html
import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

type State = "idle" | "pending" | "success" | "error";

export function StatefulButton({
  action,
  label,
  pendingLabel,
  successLabel,
  successMessage,
}: {
  /** The real request. Throw an Error whose message is the text to show. */
  action: () => Promise<void>;
  label: string;
  pendingLabel: string;
  successLabel: string;
  successMessage?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state !== "success") return;
    const t = setTimeout(() => setState("idle"), 1500);
    return () => clearTimeout(t);
  }, [state]);

  async function run() {
    if (state === "pending") return;
    setState("pending");
    setMessage("");
    try {
      await action();
      setState("success");
      setMessage(successMessage ?? "");
    } catch (e) {
      setState("error");
      setMessage(e instanceof Error ? e.message : "Something went wrong. Try again.");
    }
  }

  const show = (s: State[]) => (s.includes(state) ? "visible" : "invisible");

  return (
    <div className="inline-grid justify-items-start gap-2 text-base font-medium">
      <button
        type="button"
        onClick={run}
        aria-busy={state === "pending"}
        className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-primary-foreground transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-busy:cursor-progress aria-busy:opacity-80"
      >
        {/* All labels share one grid cell, so the button keeps the width of the longest. */}
        <span className="grid">
          <span className={`col-start-1 row-start-1 ${show(["idle", "error"])}`}>{label}</span>
          <span className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${show(["pending"])}`}>
            <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
            {pendingLabel}
          </span>
          <span className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${show(["success"])}`}>
            <Check className="size-4" aria-hidden />
            {successLabel}
          </span>
        </span>
      </button>
      <p role="status" aria-live="polite" className={`min-h-5 text-sm ${state === "error" ? "text-destructive" : "text-foreground-secondary"}`}>
        {message}
      </p>
    </div>
  );
}

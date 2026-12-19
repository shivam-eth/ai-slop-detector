"use client";
// approval-card. Purpose, content, states and a11y notes: ../html/approval-card.html
import { useRef, useState } from "react";

type State = "waiting" | "editing" | "running" | "done" | "denied" | "failed";

export function ApprovalCard({
  question,
  facts,
  targets,
  preview,
  approveLabel,
  onApprove,
  onSaveDraft,
  onDeny,
  expired = false,
}: {
  /** "Send 2 payment reminders?" */
  question: string;
  /** Sender, reversibility and cost in plain sentences: "Emails can't be unsent. No cost." */
  facts: string;
  /** Every target by name, with what happens to it. */
  targets: { name: string; detail: string }[];
  /** The first draft, with a label saying whose it is: { label: "Draft 1 of 2, to Ama Owusu", text }. */
  preview?: { label: string; text: string };
  /** Names the action and the count: "Send 2 emails". Never "OK". */
  approveLabel: string;
  /** Resolve to the result line. Throw an Error whose message says what failed. */
  onApprove: () => Promise<string>;
  /** Given when drafts can be edited before approving. */
  onSaveDraft?: (text: string) => void;
  onDeny: () => void;
  /** The agent stopped waiting. The card says so and offers nothing to press. */
  expired?: boolean;
}) {
  const [state, setState] = useState<State>("waiting");
  const [status, setStatus] = useState("The assistant waits for your answer.");
  const [draft, setDraft] = useState(preview?.text ?? "");
  const statusRef = useRef<HTMLParagraphElement>(null);
  const busy = state === "running";
  const btn = "h-9 rounded-md border px-4 transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-60";
  const say = (text: string, focus = false) => { setStatus(text); if (focus) requestAnimationFrame(() => statusRef.current?.focus()); };

  const approve = async () => {
    if (busy || state === "editing") return;
    setState("running");
    say("Working…");
    try {
      say(await onApprove(), true);
      setState("done");
    } catch (e) {
      setState("failed");
      say(e instanceof Error ? e.message : "That didn't go through. Nothing was sent; try again.", true);
    }
  };

  return (
    <section aria-label={question} className="grid gap-4 rounded-lg border border-border bg-card p-5 text-base font-medium text-foreground">
      <div>
        <p>{question}</p>
        <p className="text-sm text-foreground-secondary">{facts}</p>
      </div>
      <ul className="rounded-md border border-border text-sm">
        {targets.map((t, i) => (
          <li key={`${t.name}-${i}`} className="grid gap-x-3 border-t border-border px-3 py-2 first:border-t-0 sm:grid-cols-[1fr_auto]">
            <span>{t.name}</span>
            <span className="text-muted-foreground">{t.detail}</span>
          </li>
        ))}
      </ul>
      {preview && (
        <div className="grid gap-2">
          <p className="text-sm text-muted-foreground">{preview.label}</p>
          {state === "editing" ? (
            <textarea
              autoFocus
              aria-label={preview.label}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={4}
              className="rounded-md border border-input bg-card p-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
            />
          ) : (
            <p className="whitespace-pre-wrap rounded-md bg-muted p-3 text-sm text-foreground-secondary">{draft}</p>
          )}
        </div>
      )}
      {expired ? (
        <p className="text-sm text-foreground-secondary">This request expired. Ask the assistant again if you still want it done.</p>
      ) : (state === "waiting" || state === "editing" || state === "running" || state === "failed") && (
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-disabled={busy || state === "editing"} onClick={approve} className={`${btn} border-primary bg-primary text-primary-foreground`}>
            {state === "failed" ? `Try again: ${approveLabel}` : approveLabel}
          </button>
          {onSaveDraft && (
            <button
              type="button"
              aria-disabled={busy}
              onClick={() => {
                if (busy) return;
                if (state === "editing") { onSaveDraft(draft); setState("waiting"); say("Draft saved. The assistant waits for your answer."); }
                else { setState("editing"); say("Editing the draft. Save to go back to the approval."); }
              }}
              className={`${btn} border-input bg-card`}
            >
              {state === "editing" ? "Save draft" : "Edit draft"}
            </button>
          )}
          <button
            type="button"
            aria-disabled={busy}
            onClick={() => {
              if (busy) return;
              if (state === "editing") { setDraft(preview?.text ?? ""); setState("waiting"); say("Edit cancelled."); return; }
              onDeny();
              setState("denied");
              say("Declined. The assistant has been told.", true);
            }}
            className={`${btn} border-input bg-card`}
          >
            {state === "editing" ? "Cancel edit" : "Don't do it"}
          </button>
        </div>
      )}
      <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className={`min-h-5 text-sm outline-none ${state === "failed" ? "text-destructive" : "text-foreground-secondary"}`}>{status}</p>
    </section>
  );
}

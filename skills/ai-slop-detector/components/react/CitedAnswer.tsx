"use client";
// cited-answer. Purpose, content, states and a11y notes: ../html/cited-answer.html
import { Fragment, useEffect, useId, useRef, useState } from "react";

export type Source = { title: string; where: string; quote: string; href: string };
/** Answer text split into parts; a number is a citation of sources[n]. */
export type AnswerPart = string | number;

export function CitedAnswer({
  paragraphs,
  sources,
  onRegenerate,
  onFeedback,
}: {
  paragraphs: AnswerPart[][];
  sources: Source[];
  onRegenerate?: () => void;
  onFeedback?: (helpful: boolean) => void;
}) {
  const popId = useId();
  const [open, setOpen] = useState<{ key: string; src: number } | null>(null);
  const [vote, setVote] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);
  const [said, setSaid] = useState("");
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  const copy = async () => {
    const text = paragraphs.map((p) => p.filter((x) => typeof x === "string").join("")).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setSaid("Answer copied without the source numbers.");
      clearTimeout(t.current);
      t.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      setSaid("Copy is blocked here.");
    }
  };

  return (
    <article onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }} className="grid gap-4 text-base font-medium text-foreground">
      <div className="grid gap-3">
        {paragraphs.map((p, pi) => (
          <p key={pi} className="max-w-[65ch]">
            {p.map((part, i) => {
              if (typeof part === "string") return <Fragment key={i}>{part}</Fragment>;
              const key = `${pi}-${i}`;
              const s = sources[part];
              if (!s) return null;
              const isOpen = open?.key === key;
              return (
                // Word joiners keep the marker on the same line as the word before it.
                <span key={key} className="relative whitespace-nowrap">
                  {"\u2060"}
                  <button
                    type="button"
                    aria-label={`Source ${part + 1}: ${s.title}`}
                    aria-expanded={isOpen}
                    aria-describedby={isOpen ? popId : undefined}
                    onMouseEnter={() => setOpen({ key, src: part })}
                    onMouseLeave={() => setOpen(null)}
                    onFocus={() => setOpen({ key, src: part })}
                    onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}
                    onBlur={() => setOpen(null)}
                    className="ml-1 inline-grid h-5 min-w-5 place-items-center rounded-sm bg-muted px-1 align-[1px] text-sm leading-none tabular-nums text-foreground-secondary hover:bg-foreground hover:text-background aria-expanded:bg-foreground aria-expanded:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {part + 1}
                  </button>
                  {isOpen && (
                    <span id={popId} role="tooltip" className="absolute left-0 top-full z-10 mt-2 block w-80 max-w-[80vw] rounded-md border border-border bg-card p-3 text-sm shadow-lg">
                      {s.title}
                      <span className="block text-muted-foreground">{s.where}</span>
                      <q className="mt-2 block text-foreground-secondary">{s.quote}</q>
                    </span>
                  )}
                </span>
              );
            })}
          </p>
        ))}
      </div>
      <ol className="grid gap-2 border-t border-border pt-3 text-sm">
        {sources.map((s, i) => (
          <li key={s.href + i} className="grid grid-cols-[24px_1fr]">
            <span className="tabular-nums text-muted-foreground">{i + 1}</span>
            <span>
              <a href={s.href} className="underline decoration-input underline-offset-4">{s.title}</a> <span className="text-muted-foreground">{s.where}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-1 text-sm">
        {[
          { label: copied ? "Copied" : "Copy", run: copy },
          ...(onRegenerate ? [{ label: "Regenerate", run: onRegenerate }] : []),
        ].map((a) => (
          <button key={a.label} type="button" onClick={a.run} className="h-7 rounded-sm px-2 text-foreground-secondary hover:bg-muted hover:text-foreground">{a.label}</button>
        ))}
        {onFeedback && [true, false].map((h) => (
          <button key={String(h)} type="button" aria-pressed={vote === h} onClick={() => { setVote(h); onFeedback(h); setSaid("Thanks, feedback recorded."); }} className="h-7 rounded-sm px-2 text-foreground-secondary hover:bg-muted hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground">
            {h ? "Helpful" : "Not helpful"}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">{said}</p>
    </article>
  );
}

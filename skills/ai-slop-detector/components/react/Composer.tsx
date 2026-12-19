"use client";
// composer. Purpose, content, states and a11y notes: ../html/composer.html
import { useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowUp, Paperclip, Square, X } from "lucide-react";

export function Composer({
  placeholder,
  onSend,
  onStop,
  streaming,
  limit = 4000,
  maxMb = 20,
  accept = ".pdf,.csv,image/*",
}: {
  /** One line on what the assistant can do here. */
  placeholder: string;
  /** Reject with an Error to keep the message and show it with a Retry. */
  onSend: (text: string, files: File[]) => Promise<void> | void;
  onStop: () => void;
  streaming: boolean;
  limit?: number;
  maxMb?: number;
  accept?: string;
}) {
  const id = useId();
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [hint, setHint] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const over = text.length > limit;
  const canSend = !over && (text.trim().length > 0 || files.length > 0);

  const submit = async () => {
    if (streaming) { onStop(); area.current?.focus(); return; }
    if (!canSend) return;
    const sent = { text, files };
    setText("");
    setFiles([]);
    setHint("");
    try {
      await onSend(sent.text, sent.files);
    } catch (e) {
      // Put the message back so nothing typed is lost.
      setText((now) => (now ? now : sent.text));
      setFiles((now) => (now.length ? now : sent.files));
      setHint(`${e instanceof Error ? e.message : "Couldn't send."} Your message is kept; press Enter to retry.`);
    }
    area.current?.focus();
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="grid gap-2 text-base font-medium text-foreground">
      <div className="grid gap-2 rounded-lg border border-input bg-card p-3 transition-colors focus-within:border-foreground-secondary focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-ring">
        {files.length > 0 && (
          <div aria-label="Attachments" className="flex flex-wrap gap-2">
            {files.map((f, i) => (
              <span key={f.name + i} className="inline-flex h-7 items-center gap-2 rounded-sm bg-muted pl-2 pr-1 text-sm">
                {f.name}
                <span className="tabular-nums text-muted-foreground">{f.size < 1048576 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / 1048576).toFixed(1)} MB`}</span>
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => { setFiles(files.filter((_, k) => k !== i)); area.current?.focus(); }} className="grid size-5 place-items-center rounded-sm text-muted-foreground hover:text-foreground">
                  <X className="size-3" aria-hidden />
                </button>
              </span>
            ))}
          </div>
        )}
        <label htmlFor={id} className="sr-only">Message</label>
        <textarea
          ref={area}
          id={id}
          aria-describedby={`${id}-hint`}
          rows={1}
          value={text}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!streaming) void submit(); } }}
          className="max-h-52 min-h-6 resize-none bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => picker.current?.click()} aria-label={`Attach a file (up to ${maxMb} MB)`} className="grid size-8 place-items-center rounded-md text-foreground-secondary hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <Paperclip className="size-4" aria-hidden />
          </button>
          <input
            ref={picker}
            type="file"
            hidden
            multiple
            accept={accept}
            onChange={(e) => {
              const picked = [...(e.target.files ?? [])];
              const tooBig = picked.filter((f) => f.size > maxMb * 1024 * 1024);
              setFiles([...files, ...picked.filter((f) => !tooBig.includes(f))]);
              setHint(tooBig.length ? `${tooBig.map((f) => f.name).join(", ")} ${tooBig.length > 1 ? "are" : "is"} over ${maxMb} MB, so not attached.` : "");
              e.target.value = "";
            }}
          />
          <span className={`ml-auto text-sm tabular-nums ${over ? "text-destructive" : "text-muted-foreground"}`}>
            {text.length > limit * 0.9 ? `${text.length.toLocaleString("en-GB")} / ${limit.toLocaleString("en-GB")}` : ""}
          </span>
          <button
            type="submit"
            disabled={!streaming && !canSend}
            aria-label={streaming ? "Stop the reply" : "Send"}
            className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground transition active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {streaming ? <Square className="size-3 fill-current" aria-hidden /> : <ArrowUp className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
      <p id={`${id}-hint`} className="text-sm text-muted-foreground">Enter to send, Shift+Enter for a new line.</p>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-foreground-secondary">{hint || (streaming ? "Replying…" : "")}</p>
    </form>
  );
}

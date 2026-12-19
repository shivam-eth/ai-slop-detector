"use client";
// field. Purpose, content, states and a11y notes: ../html/field.html
import { useId, useState, type InputHTMLAttributes } from "react";
import { CircleAlert } from "lucide-react";

export function Field({
  label,
  hint,
  validate,
  ...input
}: {
  label: string;
  hint?: string;
  /** Return the error message, or null when the value is valid. */
  validate: (value: string) => string | null;
} & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const id = input.id ?? auto;
  const noteId = `${id}-note`;
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="grid max-w-sm gap-2 text-base font-medium">
      <label htmlFor={id} className="text-sm text-foreground">{label}</label>
      <input
        {...input}
        id={id}
        aria-describedby={[input["aria-describedby"], noteId].filter(Boolean).join(" ")}
        aria-invalid={checked ? Boolean(error) : undefined}
        onBlur={(e) => { setChecked(true); setError(validate(e.target.value)); input.onBlur?.(e); }}
        onChange={(e) => { if (checked) setError(validate(e.target.value)); input.onChange?.(e); }}
        className={`h-9 rounded-md border border-input bg-card px-3 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-invalid:border-destructive ${input.className ?? ""}`}
      />
      <p id={noteId} className={`flex min-h-5 items-start gap-1 text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}>
        {error && <CircleAlert className="mt-1 size-3 shrink-0" aria-hidden />}
        <span>{error ?? hint}</span>
      </p>
    </div>
  );
}

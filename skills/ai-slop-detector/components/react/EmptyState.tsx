// empty-state. Purpose, content, states and a11y notes: ../html/empty-state.html
import type { ReactNode } from "react";
import { X } from "lucide-react";

/** First use: what will appear here and the one action that fills it. */
export function EmptyState({
  title,
  text,
  action,
  secondary,
  preview,
}: {
  title: string;
  text: string;
  action: ReactNode;
  secondary?: ReactNode;
  /** Optional ghost of one filled row, so people see what is coming. */
  preview?: ReactNode;
}) {
  return (
    <section className="grid gap-4 rounded-lg border border-dashed border-input bg-card px-6 py-8 text-base font-medium text-foreground">
      {preview && <div aria-hidden className="rounded-sm bg-muted px-3 py-2 text-sm text-muted-foreground">{preview}</div>}
      <h3 className="text-base font-medium">{title}</h3>
      <p className="max-w-[46ch] text-foreground-secondary">{text}</p>
      <div className="flex flex-wrap items-center gap-4">{action}{secondary}</div>
    </section>
  );
}

/** No results: name the filters and let people remove one or all. */
export function NoResults({
  noun,
  filters,
  onRemove,
  onClear,
}: {
  noun: string;
  filters: { id: string; label: string }[];
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  return (
    <section className="grid gap-4 rounded-lg border border-dashed border-input bg-card px-6 py-8 text-base font-medium text-foreground">
      <h3 className="text-base font-medium">No {noun} match these filters</h3>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <span key={f.id} className="inline-flex h-7 items-center gap-1 rounded-full bg-muted pl-3 pr-2 text-sm">
            {f.label}
            <button type="button" onClick={() => onRemove(f.id)} aria-label={`Remove filter ${f.label}`} className="grid size-5 place-items-center rounded-full text-muted-foreground hover:text-foreground">
              <X className="size-3" aria-hidden />
            </button>
          </span>
        ))}
      </div>
      <button type="button" onClick={onClear} className="justify-self-start underline underline-offset-4">Clear all filters</button>
    </section>
  );
}

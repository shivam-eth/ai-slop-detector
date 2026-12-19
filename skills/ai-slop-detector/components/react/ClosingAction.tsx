// closing-action. Purpose, content, states and a11y notes: ../html/closing-action.html
// Use once per page.
export function ClosingAction({
  headline,
  reassurance,
  action,
  secondary,
}: {
  /** The outcome in one line. */
  headline: string;
  /** Only what the business really offers: trial length, no card, how to cancel. */
  reassurance: string;
  action: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="grid max-w-5xl items-end gap-x-12 gap-y-6 border-t border-border py-12 text-base font-medium text-foreground sm:grid-cols-[1fr_auto]">
      <div>
        <h2 className="max-w-[28ch] text-balance text-xl font-medium">{headline}</h2>
        <p className="mt-2 max-w-[52ch] text-foreground-secondary">{reassurance}</p>
      </div>
      <div className="grid gap-2 sm:justify-items-start">
        <a href={action.href} className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-primary-foreground transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          {action.label}
        </a>
        {secondary && <a href={secondary.href} className="text-sm text-foreground-secondary underline underline-offset-4">{secondary.label}</a>}
      </div>
    </section>
  );
}

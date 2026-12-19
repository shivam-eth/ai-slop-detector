// product-hero. Purpose, content, states and a11y notes: ../html/product-hero.html
// The h1 uses the direction's display size: set --display (or swap the class) per piece.
import type { ReactNode } from "react";

export function ProductHero({
  headline,
  lead,
  action,
  secondary,
  note,
  view,
  layout = "split",
}: {
  /** Two lines or fewer. */
  headline: string;
  /** One sentence with a fact the picture can't show. */
  lead: string;
  action: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** A true reassurance: "Free for 5 invoices a month. No card needed." */
  note?: string;
  /** The real product: a coded screen, a live demo, or the user's own screenshot. */
  view: ReactNode;
  layout?: "split" | "centered";
}) {
  const centered = layout === "centered";
  return (
    <section
      data-moment
      className={`grid items-center gap-8 bg-background px-4 py-12 text-base font-medium text-foreground md:gap-12 md:px-6 md:py-16 ${centered ? "justify-items-center text-center" : "md:grid-cols-2"}`}
    >
      <div className={`grid max-w-xl gap-5 ${centered ? "justify-items-center" : ""}`}>
        <h1 className="text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-[length:var(--display)]">{headline}</h1>
        <p className="max-w-[44ch] text-pretty text-xl text-foreground-secondary">{lead}</p>
        <div className="flex flex-wrap items-center gap-5">
          <a href={action.href} className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-primary-foreground transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            {action.label}
          </a>
          {secondary && <a href={secondary.href} className="underline underline-offset-4">{secondary.label}</a>}
        </div>
        {note && <span className="text-sm text-muted-foreground">{note}</span>}
      </div>
      <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card text-left shadow-[0_24px_48px_rgb(0_0_0/0.08)]">{view}</div>
    </section>
  );
}

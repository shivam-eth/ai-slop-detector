"use client";
// pricing. Purpose, content, states and a11y notes: ../html/pricing.html
import { useId, useState } from "react";
import { Check } from "lucide-react";

export type Tier = {
  name: string;
  for: string;
  /** 0 for free. */
  monthly: number;
  action: { label: string; href: string };
  /** "Everything in Free, plus" for every tier after the first. */
  includesFrom?: string;
  features: string[];
  /** Line under the price for a free tier: "No card needed". */
  freeNote?: string;
  primary?: boolean;
};

export function Pricing({
  tiers,
  yearlyDiscount,
  currency = "€",
  period = "a month",
  after = "after the trial",
  more,
}: {
  tiers: Tier[];
  /** The real discount, 0-1. The saving shown is computed from it. */
  yearlyDiscount: number;
  currency?: string;
  period?: string;
  after?: string;
  /** Route above the top tier. */
  more?: { text: string; label: string; href: string };
}) {
  const name = useId();
  const [yearly, setYearly] = useState(false);
  const money = (v: number) => `${currency}${Number.isInteger(v) ? v : v.toFixed(2)}`;
  const paid = tiers.find((t) => t.monthly > 0);
  const yearOf = (m: number) => Math.round(m * 12 * (1 - yearlyDiscount));
  const monthsFree = paid ? Math.round((paid.monthly * 12 - yearOf(paid.monthly)) / paid.monthly) : 0;

  return (
    <section className="grid max-w-4xl gap-6 text-base font-medium text-foreground">
      <fieldset className="inline-flex justify-self-start gap-1 rounded-md bg-muted p-1">
        <legend className="sr-only">Billing period</legend>
        {[false, true].map((y) => (
          <label key={String(y)} className="relative inline-flex h-8 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm text-foreground-secondary transition-colors has-checked:bg-card has-checked:text-foreground has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-ring">
            <input type="radio" name={name} checked={yearly === y} onChange={() => setYearly(y)} className="absolute opacity-0" />
            {y ? "Yearly" : "Monthly"}
            {y && monthsFree > 0 && <span className="text-success">{monthsFree} months free</span>}
          </label>
        ))}
      </fieldset>
      <div className="grid gap-4 md:grid-flow-col md:auto-cols-fr">
        {tiers.map((t) => {
          const year = yearOf(t.monthly);
          return (
            <article key={t.name} className="grid content-start gap-4 rounded-lg border border-border bg-card p-6">
              <div>
                <p>{t.name}</p>
                <p className="text-sm text-foreground-secondary">{t.for}</p>
              </div>
              <div className="flex items-baseline gap-1 tabular-nums">
                <b className="text-xl font-semibold">{money(t.monthly && yearly ? year / 12 : t.monthly)}</b>
                {t.monthly > 0 && <span className="text-sm text-muted-foreground">{period}</span>}
              </div>
              <p className="min-h-5 text-sm text-muted-foreground">
                {t.monthly === 0 ? t.freeNote : yearly ? `${money(year)} billed yearly, ${after}` : `Billed monthly, ${after}`}
              </p>
              <a
                href={t.action.href}
                className={`inline-flex h-9 items-center justify-center rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${t.primary ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}
              >
                {t.action.label}
              </a>
              <ul className="grid gap-2 text-sm">
                {t.includesFrom && <li>Everything in {t.includesFrom}, plus</li>}
                {t.features.map((f) => (
                  <li key={f} className="grid grid-cols-[16px_1fr] gap-2 text-foreground-secondary">
                    <span className="flex h-5 items-center"><Check className="size-4 text-foreground" aria-hidden /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      {more && (
        <p className="text-sm text-foreground-secondary">
          {more.text} <a href={more.href} className="text-foreground underline underline-offset-4">{more.label}</a>.
        </p>
      )}
    </section>
  );
}

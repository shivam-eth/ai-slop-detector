"use client";
// faq. Purpose, content, states and a11y notes: ../html/faq.html
import { useState, type ReactNode } from "react";

export function Faq({ title, contact, items }: { title: string; contact: ReactNode; items: { q: string; a: string }[] }) {
  const [query, setQuery] = useState("");
  const shown = query ? items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(query.toLowerCase())) : items;

  return (
    <section className="grid max-w-5xl gap-x-12 gap-y-8 text-base font-medium text-foreground md:grid-cols-[4fr_7fr]">
      <div className="order-2 grid gap-3 self-start md:sticky md:top-6 md:order-none">
        <h2 className="text-xl font-medium">{title}</h2>
        <div className="text-foreground-secondary">{contact}</div>
      </div>
      <div>
        {/* A search field earns its place past eight questions. */}
        {items.length > 8 && (
          <input
            type="search"
            aria-label="Search questions"
            placeholder="Search questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-4 h-9 w-full rounded-md border border-input bg-card px-3 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
          />
        )}
        {shown.map((i) => (
          <details key={i.q} className="group border-t border-border last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              {i.q}
              <span aria-hidden className="mr-1 size-2 shrink-0 rotate-45 border-b-2 border-r-2 border-muted-foreground transition-transform duration-200 group-open:-rotate-[135deg]" />
            </summary>
            <p className="mb-4 max-w-[60ch] text-foreground-secondary">{i.a}</p>
          </details>
        ))}
        {query && !shown.length && <p className="py-4 text-foreground-secondary">No questions match "{query}".</p>}
      </div>
    </section>
  );
}

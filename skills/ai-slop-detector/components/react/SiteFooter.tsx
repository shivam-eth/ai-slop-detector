// site-footer. Purpose, content, states and a11y notes: ../html/site-footer.html
// Sized to the links that exist. Past about eight, split into two labelled groups.
export function SiteFooter({
  name,
  links,
  legal,
  entity,
  year,
}: {
  name: string;
  links: { label: string; href: string }[];
  legal: { label: string; href: string }[];
  /** The legal entity and place: "Fennel Studio Ltd, Dublin". */
  entity: string;
  /** Pass it from the server or build, so server and client render the same year. */
  year: number;
}) {
  return (
    <footer className="flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border py-8 text-sm font-medium text-foreground-secondary">
      <span className="text-base text-foreground">{name}</span>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={`${l.label}-${l.href}`}><a href={l.href} className="hover:text-foreground hover:underline hover:underline-offset-4">{l.label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="flex basis-full flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
        <span>© {year} {entity}</span>
        {legal.map((l) => <a key={`${l.label}-${l.href}`} href={l.href} className="hover:text-foreground">{l.label}</a>)}
      </div>
    </footer>
  );
}

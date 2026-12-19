// testimonial. Purpose, content, states and a11y notes: ../html/testimonial.html
export function Testimonial({
  quote,
  name,
  role,
  company,
  photo,
  fact,
  link,
}: {
  /** Approved by the customer, word for word. */
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Only a photo the user supplied. No generated faces, no initials circle. */
  photo?: string;
  /** A result tied to the product: { value: "18 days", label: "average time to pay, down from 31" } */
  fact?: { value: string; label: string };
  link?: { label: string; href: string };
}) {
  return (
    <figure className="m-0 grid max-w-3xl gap-6 text-base font-medium text-foreground">
      <blockquote className="text-pretty text-xl">
        <p>“{quote}”</p>
      </blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-3">
          {photo && <img src={photo} alt="" className="size-10 rounded-full object-cover" />}
          <span className="grid">
            {name}
            <span className="text-sm text-foreground-secondary">{role}, {company}</span>
          </span>
        </span>
        {fact && (
          <span className="border-l border-border pl-6 text-sm text-foreground-secondary">
            <b className="block text-base font-medium tabular-nums text-foreground">{fact.value}</b>
            {fact.label}
          </span>
        )}
        {link && <a href={link.href} className="text-sm underline underline-offset-4">{link.label}</a>}
      </figcaption>
    </figure>
  );
}

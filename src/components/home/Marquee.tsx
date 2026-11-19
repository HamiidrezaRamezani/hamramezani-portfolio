/** Slow keyword strip between hero and about. Decorative: duplicates content already on the page. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pe-10">
      {items.map((x) => (
        <li key={x} className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] text-ice/70 [html[lang=fa]_&]:font-bold">
          {x}<span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className="marquee hairline-t hairline-b bg-ink/30 py-6">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  );
}

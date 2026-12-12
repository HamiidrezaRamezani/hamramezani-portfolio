import Link from "next/link";
import type { ReactNode } from "react";
import type { Item, Content } from "@/content";

export const arrow = <span aria-hidden="true" className="inline-block opacity-70 rtl:-scale-x-100">→</span>;

export function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return <p className="eyebrow mb-3">{n && <span className="me-2 opacity-60">{n}</span>}{children}</p>;
}

export function Draft({ ui }: { ui: Content["ui"] }) {
  return <span className="tag">{ui.draft}</span>;
}

export function Emo({ children, lg = false }: { children: ReactNode; lg?: boolean }) {
  return <span aria-hidden="true" className={`emo ${lg ? "emo-lg" : ""}`}>{children}</span>;
}

export function Chips({ items, href }: { items: Item[]; href: (i: Item) => string }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((i) => (
        <li key={i.slug ?? i.title}>
          <Link href={href(i)} className="chip"><Emo>{i.emoji}</Emo>{i.title}</Link>
        </li>
      ))}
    </ul>
  );
}

export function Tiles({ items, href }: { items: Item[]; href: (i: Item) => string }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {items.map((i) => (
        <li key={i.slug ?? i.title}>
          <Link href={href(i)} className="tile">
            <span className="emo-box emo mb-3 !grid">{i.emoji}</span>
            <p className="font-bold leading-snug">{i.title} {arrow}</p>
            {i.text && <p className="mt-1 text-[.93rem] leading-snug text-muted">{i.text}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb { label: string; href?: string }

/** Chevrons flip in RTL via the `flip-rtl` helper; the list itself flows with the document direction. */
export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className="mb-8 text-[0.8125rem] text-slate">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-2">
              {c.href && !last ? (
                <Link href={c.href} className="transition-colors hover:text-ice">{c.label}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "text-ice/80" : undefined}>{c.label}</span>
              )}
              {!last && <ChevronRight aria-hidden="true" size={14} className="flip-rtl opacity-60" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

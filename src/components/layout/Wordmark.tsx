import Link from "next/link";
import { cn } from "@/lib/cn";

/** Text-only wordmark. No invented logo: just typography. */
export function Wordmark({ name, href, className, onClick }: { name: string; href: string; className?: string; onClick?: () => void }) {
  const [first, ...rest] = name.split(" ");
  return (
    <Link href={href} onClick={onClick} aria-label={name} className={cn("group inline-flex items-baseline gap-[0.3em] leading-none", className)}>
      <span className="font-display text-[1.55rem] text-ice [html[lang=fa]_&]:text-[1.25rem] [html[lang=fa]_&]:font-extrabold">{first}</span>
      <span className="font-display text-[1.55rem] italic text-ice/55 transition-colors group-hover:text-accent [html[lang=fa]_&]:text-[1.25rem] [html[lang=fa]_&]:font-light [html[lang=fa]_&]:not-italic">{rest.join(" ")}</span>
    </Link>
  );
}

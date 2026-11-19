import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "text";
  external?: boolean;
  className?: string;
  newTabLabel?: string;
}

const base =
  "group inline-flex items-center justify-center gap-3 font-medium text-[0.95rem] leading-none transition-colors duration-300 select-none";
const variants = {
  primary: "h-12 px-6 rounded-[3px] bg-ice text-obsidian hover:bg-accent",
  ghost: "h-12 px-6 rounded-[3px] border border-line-strong text-ice hover:border-accent hover:text-accent",
  text: "h-auto py-1 text-ice hover:text-accent border-b border-line-strong hover:border-accent pb-1",
} as const;

export function ButtonLink({ href, children, variant = "primary", external, className, newTabLabel }: Props) {
  const cls = cn(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        {newTabLabel && <span className="sr-only">({newTabLabel})</span>}
        <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight aria-hidden="true" size={16} className="arrow shrink-0" />
    </Link>
  );
}

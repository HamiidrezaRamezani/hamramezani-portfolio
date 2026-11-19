import { cn } from "@/lib/cn";

/** Marks placeholder content. Visible, but quiet. */
export function SampleBadge({ label, title, className }: { label: string; title: string; className?: string }) {
  return (
    <span
      title={title}
      className={cn(
        "inline-flex items-center rounded-[2px] border border-dashed border-line-strong px-1.5 py-0.5 align-middle text-[0.68rem] leading-none text-slate",
        "font-mono uppercase tracking-[0.14em] [html[lang=fa]_&]:font-sans [html[lang=fa]_&]:normal-case [html[lang=fa]_&]:tracking-normal [html[lang=fa]_&]:text-[0.72rem]",
        className,
      )}
    >
      {label}
    </span>
  );
}

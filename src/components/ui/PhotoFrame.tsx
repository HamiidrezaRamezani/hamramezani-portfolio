import type { MediaImage } from "@/content/types";
import { cn } from "@/lib/cn";

interface Props {
  /** Resolved public URL (see lib/media.ts). Missing → designed placeholder. */
  src?: string;
  alt: string;
  /** Tailwind aspect class, e.g. "aspect-[4/5]" */
  ratio?: string;
  className?: string;
  priority?: boolean;
  /** Placeholder content */
  placeholderLabel?: string;
  hint?: string;
  initials?: string;
}

/**
 * A framed photo. Real image when one exists, otherwise a blueprint-style placeholder
 * that makes it obvious where a photo belongs (and disappears the moment the file is added).
 */
export function PhotoFrame({ src, alt, ratio = "aspect-[4/5]", className, priority, placeholderLabel, hint, initials }: Props) {
  return (
    <figure className={cn("brackets relative p-[6px]", className)}>
      <div className={cn("relative overflow-hidden bg-ink", ratio)}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- plain <img>: works identically on Node and static hosting, no loader needed
          <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : undefined} className="h-full w-full object-cover" />
        ) : (
          <div role="img" aria-label={alt} className="hatch flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            {initials && <span aria-hidden="true" className="font-display text-[clamp(3rem,9vw,6.5rem)] leading-none text-ice/15 [html[lang=fa]_&]:font-extrabold">{initials}</span>}
            {placeholderLabel && (
              <span className="inline-flex rounded-[2px] border border-dashed border-line-strong px-2 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-slate [html[lang=fa]_&]:font-sans [html[lang=fa]_&]:text-[0.75rem] [html[lang=fa]_&]:normal-case [html[lang=fa]_&]:tracking-normal">{placeholderLabel}</span>
            )}
            {hint && <span dir="ltr" className="max-w-[16rem] text-[0.75rem] leading-snug text-slate/80">{hint}</span>}
          </div>
        )}
        {src && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent" />}
      </div>
    </figure>
  );
}

export type { MediaImage };

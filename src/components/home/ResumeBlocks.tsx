import type { ResumeItem } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { SampleBadge } from "@/components/ui/SampleBadge";

/** Vertical timeline used on the home page and the full CV. */
export function Timeline({ items, t }: { items: ResumeItem[]; t: Messages }) {
  return (
    <ol className="relative space-y-9 border-s border-line-strong ps-8">
      {items.map((it, i) => (
        <li key={`${it.title}-${i}`} className="relative">
          <span aria-hidden="true" className="absolute -start-[2.4rem] top-[0.55rem] size-2.5 rounded-full border border-accent bg-obsidian" />
          <p className="eyebrow flex flex-wrap items-center gap-3">
            <span dir="auto">{it.period}</span>
            {it.sample && <SampleBadge label={t.common.sample} title={t.common.sampleTitle} />}
          </p>
          <h4 className="display-sm mt-2">{it.title}</h4>
          {it.org && <p className="mt-1 text-[0.95rem] text-accent">{it.org}</p>}
          {it.text && <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-ice/70 [html[lang=fa]_&]:leading-[2]">{it.text}</p>}
        </li>
      ))}
    </ol>
  );
}

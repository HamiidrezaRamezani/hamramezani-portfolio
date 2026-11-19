import type { Locale, Profile } from "@/content/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { formatIndex } from "@/i18n/format";
import { Section } from "./Section";

export function Interests({ profile, locale }: { profile: Profile; locale: Locale }) {
  const x = profile.interests;
  return (
    <Section id="interests">
      <div className="container-site">
        <SectionHeader id="interests-title" eyebrow={x.eyebrow} title={x.title} lead={x.lead} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {x.items.map((it, i) => (
            <li key={it.title} className="tile reveal group rounded-[4px] border border-line bg-ink/40 p-7 transition-colors hover:border-line-strong">
              <div className="flex items-center justify-between">
                <DynamicIcon name={it.icon} size={34} className="text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                <span className="num text-[0.8rem] text-slate">{formatIndex(i + 1, locale)}</span>
              </div>
              <h3 className="display-sm mt-10">{it.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ice/70 [html[lang=fa]_&]:leading-[2]">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

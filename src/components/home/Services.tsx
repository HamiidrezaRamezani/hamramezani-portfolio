import type { Locale, Profile } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ButtonLink } from "@/components/ui/Button";
import { formatIndex } from "@/i18n/format";
import { Section } from "./Section";

export function Services({ profile, t, locale }: { profile: Profile; t: Messages; locale: Locale }) {
  const s = profile.services;
  return (
    <Section id="services">
      <div className="container-site">
        <SectionHeader id="services-title" eyebrow={s.eyebrow} title={s.title} lead={s.lead} badge={s.sample ? <SampleBadge label={t.common.sample} title={t.common.sampleTitle} /> : undefined} />
        <ul className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-6">
          {s.items.map((it, i) => (
            <li key={it.title} className={`tile reveal bg-obsidian p-7 md:p-9 ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-full border border-line-strong text-accent"><DynamicIcon name={it.icon} size={22} /></span>
                <span className="num text-[0.8rem] text-slate">{formatIndex(i + 1, locale)}</span>
              </div>
              <h3 className="display-sm mt-8">{it.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ice/70 [html[lang=fa]_&]:leading-[2]">{it.text}</p>
            </li>
          ))}
        </ul>
        <div className="reveal mt-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display-sm max-w-xl text-ice/90">{s.closing}</p>
          <ButtonLink href={`${localizePath(locale, "/")}#contact`}>{t.services.cta}</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

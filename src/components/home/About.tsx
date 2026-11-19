import type { Locale, Profile } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "./Section";

export function About({ profile, t, photos, locale }: { profile: Profile; t: Messages; photos: string[]; locale: Locale }) {
  const a = profile.about;
  const slots = photos.length ? photos.slice(0, 3) : [undefined, undefined];
  return (
    <Section id="about">
      <div className="container-site">
        <SectionHeader id="about-title" eyebrow={a.eyebrow} title={a.title} badge={a.sample ? <SampleBadge label={t.common.sample} title={t.common.sampleTitle} /> : undefined} />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="reveal space-y-6 lg:col-span-6">
            {a.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : "text-[1.05rem] leading-relaxed text-ice/75 [html[lang=fa]_&]:leading-[2]"}>{p}</p>
            ))}
            <dl className="mt-10 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0">
              {a.facts.map((f, i) => (
                <div key={f.label} className={`py-4 sm:px-0 ${i >= 2 ? "sm:border-t sm:border-line" : ""} ${i % 2 === 1 ? "sm:ps-6" : "sm:pe-6"}`}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-1.5 text-[1.02rem] text-ice">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 items-start gap-5 lg:col-span-5 lg:col-start-8" aria-label={t.about.photosLabel}>
            {slots.map((src, i) => (
              <PhotoFrame
                key={src ?? `ph-${i}`}
                src={src}
                alt={`${t.about.photosLabel} ${i + 1}`}
                ratio={i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/5]"}
                className={`reveal ${i % 2 === 1 ? "mt-10" : ""} ${slots.length === 1 ? "col-span-2" : ""}`}
                placeholderLabel={t.common.photo}
                hint={`about-${i + 1}.jpg`}
                initials={locale === "fa" ? "هـ" : "H"}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

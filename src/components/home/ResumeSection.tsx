import { Download, FileText } from "lucide-react";
import type { Locale, Profile } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { ButtonLink } from "@/components/ui/Button";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "./Section";
import { Timeline } from "./ResumeBlocks";

export function ResumeSection({ profile, t, locale, cvUrl }: { profile: Profile; t: Messages; locale: Locale; cvUrl: string }) {
  const r = profile.resume;
  return (
    <Section id="resume">
      <div className="container-site">
        <SectionHeader
          id="resume-title" eyebrow={r.eyebrow} title={r.title} lead={r.summary}
          badge={r.sample ? <SampleBadge label={t.common.sample} title={t.common.sampleTitle} /> : undefined}
          action={
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink href={localizePath(locale, "/resume")}>{t.resume.fullCv}</ButtonLink>
              {cvUrl && (
                <a href={cvUrl} download className="inline-flex h-12 items-center gap-3 rounded-[3px] border border-line-strong px-6 text-[0.95rem] font-medium text-ice transition-colors hover:border-accent hover:text-accent">
                  <Download aria-hidden="true" size={16} />{t.resume.download}
                </a>
              )}
            </div>
          }
        />
        <div className="grid gap-16 md:grid-cols-2">
          <div className="reveal">
            <h3 className="eyebrow mb-8 flex items-center gap-3"><FileText aria-hidden="true" size={14} />{t.resume.experience}</h3>
            <Timeline items={r.experience} t={t} />
          </div>
          <div className="reveal">
            <h3 className="eyebrow mb-8 flex items-center gap-3"><FileText aria-hidden="true" size={14} />{t.resume.education}</h3>
            <Timeline items={r.education} t={t} />
            <h3 className="eyebrow mb-5 mt-14">{t.resume.goals}</h3>
            <ul className="flex flex-wrap gap-2">
              {r.goals.map((g) => <li key={g} className="rounded-full border border-line-strong px-4 py-2 text-[0.9rem] text-ice/85">{g}</li>)}
            </ul>
          </div>
        </div>
        <div className="reveal mt-20">
          <h3 className="eyebrow mb-8">{profile.skills.title}{profile.skills.sample && <> <SampleBadge label={t.common.sample} title={t.common.sampleTitle} className="ms-2" /></>}</h3>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skills.groups.map((g) => (
              <div key={g.title}>
                <p className="display-sm mb-4 text-accent">{g.title}</p>
                <ul className="space-y-2 text-[0.98rem] text-ice/80">{g.items.map((x) => <li key={x} className="flex items-start gap-3"><span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-steel" />{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

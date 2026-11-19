import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import type { ProjectWithMedia } from "@/lib/project-media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "./Section";
import { ProjectCard, ProjectRow } from "./ProjectCards";

export function Work({ projects, t, locale }: { projects: ProjectWithMedia[]; t: Messages; locale: Locale }) {
  const personal = projects.filter((p) => p.group === "personal");
  const work = projects.filter((p) => p.group === "work");
  return (
    <Section id="work">
      <div className="container-site">
        <SectionHeader
          id="work-title" eyebrow={t.nav.work} title={t.work.title} lead={t.work.lead}
          action={
            <Link href={localizePath(locale, "/work")} className="inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[0.95rem] text-ice transition-colors hover:border-accent hover:text-accent">
              {t.work.viewAll}<ArrowUpRight aria-hidden="true" size={16} className="flip-rtl" />
            </Link>
          }
        />
        <h3 className="eyebrow mb-6">{t.work.personalTitle}</h3>
        <div className="space-y-8">
          {personal.map((p, i) => <ProjectRow key={p.slug} project={p} t={t} locale={locale} flip={i % 2 === 1} />)}
        </div>

        {work.length > 0 && (
          <div className="mt-24">
            <h3 className="eyebrow mb-6">{t.work.workTitle}</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {work.map((p) => <ProjectCard key={p.slug} project={p} t={t} locale={locale} />)}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

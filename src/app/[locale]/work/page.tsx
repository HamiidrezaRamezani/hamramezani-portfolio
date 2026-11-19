import type { Metadata } from "next";
import { getContent } from "@/content";
import { getMessages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { getAlternatePaths } from "@/lib/alternates";
import { buildMetadata } from "@/lib/metadata";
import { withMedia } from "@/lib/project-media";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/ui/PageHero";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProjectCard, ProjectRow } from "@/components/home/ProjectCards";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  return buildMetadata({ locale, title: t.work.title, description: t.work.lead, path: "/work", alternates: await getAlternatePaths(locale, "/work") });
}

export default async function WorkPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const projects = (await getContent().listProjects(locale)).map(withMedia);
  const personal = projects.filter((p) => p.group === "personal");
  const work = projects.filter((p) => p.group === "work");
  return (
    <>
      <PageHero
        title={t.work.title} lead={t.work.lead} crumbLabel={t.a11y.breadcrumb}
        crumbs={[{ label: t.nav.about, href: localizePath(locale, "/") }, { label: t.work.title }]}
      />
      <section className="section !pt-12 md:!pt-16">
        <div className="container-site space-y-20">
          {projects.length === 0 && <EmptyState title={t.work.emptyTitle} text={t.work.emptyText} />}
          {personal.length > 0 && (
            <div>
              <h2 className="display-md mb-8">{t.work.personalTitle}</h2>
              <div className="space-y-8">{personal.map((p, i) => <ProjectRow key={p.slug} project={p} t={t} locale={locale} flip={i % 2 === 1} />)}</div>
            </div>
          )}
          {work.length > 0 && (
            <div>
              <h2 className="display-md mb-8">{t.work.workTitle}</h2>
              <div className="grid gap-6 md:grid-cols-2">{work.map((p) => <ProjectCard key={p.slug} project={p} t={t} locale={locale} />)}</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Download } from "lucide-react";
import { getContent } from "@/content";
import { getMessages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { getAlternatePaths } from "@/lib/alternates";
import { buildMetadata } from "@/lib/metadata";
import { publicFile } from "@/lib/media";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { PrintButton } from "@/components/features/PrintButton";
import { Timeline } from "@/components/home/ResumeBlocks";

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="eyebrow mb-6 border-b border-line pb-3">{children}</h2>;
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const profile = await getContent().getProfile(locale);
  return buildMetadata({ locale, title: t.resume.pageTitle, description: profile.resume.summary, path: "/resume", alternates: await getAlternatePaths(locale, "/resume") });
}

export default async function ResumePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const c = getContent();
  const [profile, settings, projects] = await Promise.all([c.getProfile(locale), c.getSettings(locale), c.listProjects(locale)]);
  const r = profile.resume;
  const cvUrl = settings.cvUrl || publicFile("cv.pdf") || "";
  const contacts = [settings.email && { label: settings.email, href: `mailto:${settings.email}` }, ...settings.socials.filter((s) => s.url).map((s) => ({ label: s.label, href: s.url }))].filter(Boolean) as Array<{ label: string; href: string }>;

  return (
    <article className="cv container-site max-w-5xl py-12 md:py-20">
      <div className="no-print"><Breadcrumbs label={t.a11y.breadcrumb} items={[{ label: t.nav.about, href: localizePath(locale, "/") }, { label: t.resume.pageTitle }]} /></div>

      <header className="mb-14 flex flex-col gap-8 border-b border-line pb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-4 flex items-center gap-3">{t.resume.pageTitle}{r.sample && <SampleBadge label={t.common.sample} title={t.common.sampleTitle} />}</p>
          <h1 className="display-xl">{settings.siteName}</h1>
          <p className="lead mt-4">{settings.tagline}</p>
          {contacts.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[0.92rem]" dir="ltr">
              {contacts.map((x) => <li key={x.href}><a href={x.href} className="text-accent hover:underline">{x.label}</a></li>)}
            </ul>
          )}
        </div>
        <div className="no-print flex flex-wrap gap-3">
          {cvUrl ? (
            <a href={cvUrl} download className="inline-flex h-12 items-center gap-3 rounded-[3px] bg-ice px-6 text-[0.95rem] font-medium text-obsidian transition-colors hover:bg-accent"><Download aria-hidden="true" size={16} />{t.resume.download}</a>
          ) : null}
          <PrintButton label={t.resume.print} />
        </div>
      </header>

      <div className="grid gap-14 md:grid-cols-12">
        <div className="space-y-14 md:col-span-8">
          <section><Heading>{t.resume.summary}</Heading><p className="text-[1.08rem] leading-relaxed text-ice/85 [html[lang=fa]_&]:leading-[2]">{r.summary}</p></section>
          <section><Heading>{t.resume.experience}</Heading><Timeline items={r.experience} t={t} /></section>
          <section><Heading>{t.resume.education}</Heading><Timeline items={r.education} t={t} /></section>
          <section>
            <Heading>{t.resume.projects}</Heading>
            <ul className="space-y-6">
              {projects.filter((p) => !p.sample).map((p) => (
                <li key={p.slug}>
                  <p className="display-sm">{p.title} <span className="text-[0.85rem] text-slate">· {p.kind}</span></p>
                  <p className="mt-1 text-[0.98rem] text-ice/75">{p.summary}</p>
                  {p.links.map((l) => <p key={l.url} dir="ltr" className="mt-1 text-[0.85rem]"><a className="text-accent hover:underline" href={l.url}>{l.url}</a></p>)}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-12 md:col-span-4">
          <section>
            <Heading>{t.resume.skills}{profile.skills.sample && <> <SampleBadge label={t.common.sample} title={t.common.sampleTitle} className="ms-2" /></>}</Heading>
            <div className="space-y-6">
              {profile.skills.groups.map((g) => (
                <div key={g.title}><p className="mb-2 text-[0.95rem] font-medium text-accent">{g.title}</p><p className="text-[0.95rem] leading-relaxed text-ice/80">{g.items.join(" · ")}</p></div>
              ))}
            </div>
          </section>
          <section>
            <Heading>{t.resume.goals}</Heading>
            <ul className="space-y-2 text-[0.95rem] text-ice/80">{r.goals.map((g) => <li key={g} className="flex gap-3"><span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />{g}</li>)}</ul>
          </section>
        </aside>
      </div>
    </article>
  );
}

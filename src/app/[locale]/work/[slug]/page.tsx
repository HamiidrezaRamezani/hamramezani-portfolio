import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/content";
import { LOCALES } from "@/content/types";
import type { ContentBlock } from "@/content/types";
import { getMessages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { getAlternatePaths } from "@/lib/alternates";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/page";
import { withMedia } from "@/lib/project-media";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Cover } from "@/components/ui/Cover";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard, StatusPill } from "@/components/home/ProjectCards";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = Promise<{ locale: string; slug: string }>;
export const dynamicParams = false;

export async function generateStaticParams() {
  const c = getContent();
  const all = await Promise.all(LOCALES.map(async (locale) => (await c.listProjects(locale)).map((p) => ({ locale, slug: p.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  const p = await getContent().getProject(locale, slug);
  if (!p) return {};
  return buildMetadata({ locale, title: p.title, description: p.summary, path: `/work/${slug}`, alternates: await getAlternatePaths(locale, `/work/${slug}`) });
}

function Body({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-editorial">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": return b.level === 2 ? <h2 key={i}>{b.text}</h2> : <h3 key={i}>{b.text}</h3>;
          case "paragraph": return <p key={i}>{b.text}</p>;
          case "quote": return <blockquote key={i}>{b.text}</blockquote>;
          case "list": return b.ordered ? <ol key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ol> : <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
          case "html": return <div key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
        }
      })}
    </div>
  );
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const c = getContent();
  const raw = await c.getProject(locale, slug);
  if (!raw) notFound();
  const project = withMedia(raw);
  const others = (await c.listProjects(locale)).filter((p) => p.slug !== slug).map(withMedia).slice(0, 2);

  const meta: Array<[string, React.ReactNode]> = [
    [t.work.meta.type, project.kind],
    [t.work.meta.status, <StatusPill key="s" status={project.status} t={t} />],
    ...(project.year ? [[t.work.meta.year, project.year] as [string, React.ReactNode]] : []),
    ...(project.role ? [[t.work.meta.role, project.role] as [string, React.ReactNode]] : []),
  ];

  const ld = {
    "@context": "https://schema.org", "@type": "CreativeWork", name: project.title, description: project.summary,
    url: absoluteUrl(localizePath(locale, `/work/${slug}`)), inLanguage: locale,
  };

  return (
    <>
      <JsonLd data={ld} />
      <section className="grid-lines hairline-b relative pt-12 pb-14 md:pt-16 md:pb-20">
        <div className="container-site">
          <Breadcrumbs
            label={t.a11y.breadcrumb}
            items={[{ label: t.nav.about, href: localizePath(locale, "/") }, { label: t.work.title, href: localizePath(locale, "/work") }, { label: project.title }]}
          />
          <p className="eyebrow hero-in mb-6 flex items-center gap-4" style={{ ["--i" as string]: 0 }}>
            <span aria-hidden="true" className="h-px w-10 bg-accent" />{project.kind}
            {project.sample && <SampleBadge label={t.common.sample} title={t.common.sampleTitle} />}
          </p>
          <h1 className="display-xl hero-in" style={{ ["--i" as string]: 1 }}>{project.title}</h1>
          <p className="lead hero-in mt-7 max-w-2xl" style={{ ["--i" as string]: 2 }}>{project.tagline}</p>
          {project.links.length > 0 && (
            <div className="hero-in mt-9 flex flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>
              {project.links.map((l, i) => (
                <ButtonLink key={l.url} href={l.url} external variant={i === 0 ? "primary" : "ghost"} newTabLabel={t.a11y.external}>{l.label}</ButtonLink>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section !pt-12">
        <div className="container-site">
          <Cover image={project.cover} src={project.coverSrc} priority className="aspect-[16/8] rounded-[4px] border border-line" />

          <div className="mt-14 grid gap-14 lg:grid-cols-12">
            <aside className="space-y-8 lg:col-span-4">
              <dl className="divide-y divide-line border-y border-line">
                {meta.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="eyebrow">{k}</dt><dd className="text-end text-[0.98rem] text-ice/90">{v}</dd>
                  </div>
                ))}
              </dl>
              {project.stack.length > 0 && (
                <div>
                  <h2 className="eyebrow mb-4">{t.work.meta.stack}</h2>
                  <ul className="flex flex-wrap gap-2" dir="ltr">{project.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
                </div>
              )}
              {project.highlights.length > 0 && (
                <div>
                  <h2 className="eyebrow mb-4">{t.work.highlights}</h2>
                  <ul className="space-y-3 text-[0.98rem] text-ice/80">
                    {project.highlights.map((h) => <li key={h} className="flex items-start gap-3"><span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />{h}</li>)}
                  </ul>
                </div>
              )}
              {project.links.length > 0 && (
                <ul className="space-y-2">
                  {project.links.map((l) => (
                    <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">{l.label}<ArrowUpRight aria-hidden="true" size={14} className="flip-rtl" /><span className="sr-only">({t.a11y.external})</span></a></li>
                  ))}
                </ul>
              )}
            </aside>
            <div className="lg:col-span-8"><Body blocks={project.body} /></div>
          </div>

          {/* Screens: real images if present; for real (non-sample) projects a labelled placeholder shows where they go. */}
          {(project.gallerySrc.length > 0 || !project.sample) && (
            <div className="mt-24">
              <h2 className="display-md mb-8">{t.work.gallery}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {(project.gallerySrc.length ? project.gallerySrc : [undefined, undefined, undefined]).map((src, i) => (
                  <PhotoFrame
                    key={src ?? i} src={src} alt={`${project.title} — ${i + 1}`} ratio="aspect-[4/3]"
                    placeholderLabel={t.common.photo} hint={`${project.slug}-${i + 1}.jpg`}
                  />
                ))}
              </div>
            </div>
          )}

          {others.length > 0 && (
            <div className="mt-28">
              <h2 className="display-md mb-8">{t.work.moreProjects}</h2>
              <div className="grid gap-6 md:grid-cols-2">{others.map((p) => <ProjectCard key={p.slug} project={p} t={t} locale={locale} />)}</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

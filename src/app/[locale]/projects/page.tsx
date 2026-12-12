import type { Metadata } from "next";
import { Atmosphere, SiteFooter, SiteHeader } from "@/components/Chrome";
import { ProjectCard } from "@/components/ProjectCard";
import { Eyebrow } from "@/components/bits";
import { CONTENT } from "@/content";
import { resolve } from "@/lib/locale";
import { LOCALES, absoluteUrl } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolve(params);
  return {
    title: `${CONTENT[locale].projects.title} — ${CONTENT[locale].hero.nick}`,
    alternates: { canonical: absoluteUrl(`/${locale}/projects`), languages: Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}/projects`)])) },
  };
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolve(params);
  const c = CONTENT[locale];
  return (
    <>
      <Atmosphere />
      <SiteHeader locale={locale} path="/projects" wide />
      <main id="main" className="mx-auto max-w-5xl px-5 pb-12 pt-12">
        <Eyebrow>{c.ui.projects}</Eyebrow>
        <h1 className="mb-8 text-4xl font-extrabold tracking-tight sm:text-5xl">{c.projects.title}</h1>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.projects.items.map((p) => (
            <li key={p.slug} className="pop"><ProjectCard item={p} href={`/${locale}/projects/${p.slug}`} ui={c.ui} /></li>
          ))}
        </ul>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

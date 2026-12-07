import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTENT, SECTION_KEYS, type Item, type LinkItem } from "@/content";
import { resolve } from "@/lib/locale";
import { LOCALES, absoluteUrl, type Locale } from "@/lib/site";

export const dynamicParams = false;
const SECTIONS = SECTION_KEYS;
type Section = (typeof SECTIONS)[number];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SECTIONS.flatMap((section) =>
      (CONTENT[locale][section].items as Item[]).filter((i) => i.slug).map((i) => ({ locale, section, slug: i.slug! })),
    ),
  );
}

function find(locale: Locale, section: string, slug: string) {
  if (!(SECTIONS as readonly string[]).includes(section)) return null;
  const c = CONTENT[locale];
  const group = c[section as Section];
  const item = (group.items as LinkItem[]).find((i) => i.slug === slug);
  return item ? { c, group, item } : null;
}

const COLORS: Record<Section, string> = { skills: "mint", doing: "butter", lately: "sky", games: "pink", products: "coral", courses: "sky", learning: "mint", loves: "lilac", sport: "butter", help: "sky" };

type P = Promise<{ locale: string; section: string; slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const { section, slug } = await params;
  const locale = await resolve(params);
  const f = find(locale, section, slug);
  if (!f) return {};
  const languages = Object.fromEntries(LOCALES.filter((l) => find(l, section, slug)).map((l) => [l, absoluteUrl(`/${l}/${section}/${slug}`)]));
  return {
    title: `${f.item.title} — ${f.c.hero.name}`,
    description: f.item.text ?? f.c.meta.description,
    alternates: { canonical: absoluteUrl(`/${locale}/${section}/${slug}`), languages },
  };
}

export default async function Detail({ params }: { params: P }) {
  const { section, slug } = await params;
  const locale = await resolve(params);
  const f = find(locale, section, slug);
  if (!f) notFound();
  const { c, group, item } = f;
  return (
    <>
      <header className="mx-auto flex max-w-2xl items-center justify-between px-5 pt-6">
        <Link href={`/${locale}`} className="chip text-sm"><span aria-hidden="true" className="rtl:-scale-x-100">←</span>{c.ui.back}</Link>
        <span className="text-sm text-muted">{group.emoji} {group.title}</span>
      </header>
      <main id="main" className="mx-auto max-w-2xl px-5 pb-16 pt-10">
        <article className="card" style={{ ["--c" as string]: `var(--color-${COLORS[section as Section]})` }}>
          <p aria-hidden="true" className="text-6xl">{item.emoji}</p>
          <h1 className="mt-4 flex flex-wrap items-center gap-3 text-4xl font-extrabold leading-tight">
            {item.title}{item.badge && <span className="tag font-medium">{item.badge}</span>}
          </h1>
          {item.text && <p className="mt-3 text-lg">{item.text}</p>}
          {item.body?.map((para) => <p key={para} className="mt-4 text-[1.05rem] leading-relaxed">{para}</p>)}
          {!item.body && <p className="mt-6 rounded-2xl border-2 border-dashed border-ink/30 p-4 text-muted">{c.ui.moreSoon}</p>}
          {item.href && (
            <p className="mt-6">
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="pill inline-flex">
                {c.ui.open}{item.badge ? ` · ${item.badge}` : ""} <span aria-hidden="true" className="rtl:-scale-x-100">↗</span>
              </a>
            </p>
          )}
        </article>
      </main>
    </>
  );
}

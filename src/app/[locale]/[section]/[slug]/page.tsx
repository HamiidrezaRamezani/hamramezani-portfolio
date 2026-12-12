import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Atmosphere, SiteFooter, SiteHeader } from "@/components/Chrome";
import { Photo } from "@/components/Photo";
import { ProjectCard } from "@/components/ProjectCard";
import { Emo, Eyebrow, arrow } from "@/components/bits";
import { CONTENT, SECTION_KEYS, type Item, type SectionKey } from "@/content";
import { resolve } from "@/lib/locale";
import { image } from "@/lib/media";
import { LOCALES, absoluteUrl, type Locale } from "@/lib/site";

export const dynamicParams = false;
type P = Promise<{ locale: string; section: string; slug: string }>;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SECTION_KEYS.flatMap((section) => CONTENT[locale][section].items.map((i) => ({ locale, section, slug: i.slug! }))),
  );
}

function find(locale: Locale, section: string, slug: string) {
  if (!(SECTION_KEYS as readonly string[]).includes(section)) return null;
  const c = CONTENT[locale];
  const group = c[section as SectionKey];
  const idx = group.items.findIndex((i) => i.slug === slug);
  const item = group.items[idx];
  return item ? { c, group, idx, item, section: section as SectionKey } : null;
}

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const { section, slug } = await params;
  const locale = await resolve(params);
  const f = find(locale, section, slug);
  if (!f) return {};
  const languages = Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}/${section}/${slug}`)]));
  return { title: `${f.item.title} — ${f.c.hero.nick}`, description: f.item.text ?? f.c.meta.description, alternates: { canonical: absoluteUrl(`/${locale}/${section}/${slug}`), languages } };
}

const accent = (s: SectionKey) => (["projects", "skills", "loves", "learning"].includes(s) ? "cyan" : "violet");

export default async function Detail({ params }: { params: P }) {
  const { section, slug } = await params;
  const locale = await resolve(params);
  const f = find(locale, section, slug);
  if (!f) notFound();
  const { c, group, item, idx } = f;
  const isProject = f.section === "projects";
  const cover = image(`${slug}-cover`);
  const shots = [1, 2, 3, 4, 5, 6].map((n) => ({ n, src: image(`${slug}-${n}`) }));
  const gallery = shots.some((s) => s.src) ? shots.filter((s) => s.src) : process.env.NODE_ENV !== "production" ? shots.slice(0, 3) : [];
  const parent = item.part ? (group.items as Item[]).find((i) => i.slug === item.part) : null;
  const related = group.items.filter((_, i) => i !== idx).slice(0, 3);
  const a = accent(f.section);
  const links = item.links ?? [];
  const hasSide = !!(item.stack?.length || item.kind || item.status || links.length || parent);
  const href = (i: Item) => `/${locale}/${section}/${i.slug}`;

  return (
    <>
      <Atmosphere />
      <SiteHeader locale={locale} path={`/${section}/${slug}`} wide />
      <main id="main" className="mx-auto max-w-5xl px-5 pb-12 pt-10">
        <nav aria-label="breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href={`/${locale}`} className="hover:text-cyan"><span aria-hidden="true" className="rtl:-scale-x-100 inline-block">←</span> {c.ui.back}</Link>
          <span aria-hidden="true">/</span>
          <Link href={isProject ? `/${locale}/projects` : `/${locale}`} className="hover:text-cyan">{group.title}</Link>
        </nav>

        {/* hero */}
        <header className="card rise" data-a={a}>
          <div className={cover || process.env.NODE_ENV !== "production" ? "grid items-center gap-8 md:grid-cols-[1.1fr_1fr]" : ""}>
            <div>
              <span className="emo-box emo emo-lg mb-5 !grid !h-16 !w-16 !text-4xl">{item.emoji}</span>
              <div className="mb-3 flex flex-wrap gap-2">
                {item.kind && <span className="tag on">{c.ui.kinds[item.kind]}</span>}
                {item.status && <span className="tag">{c.ui.statuses[item.status]}</span>}
                {item.badge && <span className="tag">{item.badge}</span>}
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{item.title}</h1>
              {item.text && <p className="mt-3 text-lg text-muted">{item.text}</p>}
              {links.length > 0 && (
                <p className="mt-6 flex flex-wrap gap-3">
                  {links.map((l, i) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn-neon" : "pill inline-flex"}>{l.label} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span></a>
                  ))}
                </p>
              )}
            </div>
            {(cover || process.env.NODE_ENV !== "production") && <div className="aspect-[4/3] overflow-hidden rounded-3xl"><Photo src={cover} name={`${slug}-cover`} alt={item.title} /></div>}
          </div>
        </header>

        {/* body + side */}
        <div className={`mt-6 grid gap-6 ${hasSide ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}>
          <section className="card pop flat" data-a={a}>
            <Eyebrow>{c.ui.overview}</Eyebrow>
            {item.body?.length ? item.body.map((p) => <p key={p} className="mb-4 text-[1.05rem] leading-relaxed last:mb-0">{p}</p>) : <p className="rounded-2xl border border-dashed border-line p-4 text-muted">{c.ui.moreSoon}</p>}
            {item.highlights && (
              <>
                <h2 className="eyebrow mb-3 mt-8">{c.ui.highlights}</h2>
                <ul className="space-y-2.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-snug"><span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />{h}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {hasSide && (
            <aside className="card pop flat h-fit" data-a="violet">
              <Eyebrow>{c.ui.details}</Eyebrow>
              <dl className="space-y-5 text-[.97rem]">
                {item.kind && <div><dt className="text-muted">{c.ui.type}</dt><dd className="font-semibold">{c.ui.kinds[item.kind]}</dd></div>}
                {item.status && <div><dt className="text-muted">{c.ui.status}</dt><dd className="font-semibold">{c.ui.statuses[item.status]}</dd></div>}
                {parent && <div><dt className="text-muted">{c.ui.partOf}</dt><dd><Link href={href(parent)} className="font-semibold text-cyan hover:underline">{parent.title}</Link></dd></div>}
                {item.stack && (
                  <div><dt className="mb-2 text-muted">{c.ui.stack}</dt><dd className="flex flex-wrap gap-2">{item.stack.map((s) => <span key={s} className="chip !py-0.5 text-sm">{s}</span>)}</dd></div>
                )}
                {links.length > 0 && (
                  <div><dt className="mb-2 text-muted">{c.ui.links}</dt><dd className="space-y-1">{links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="block text-cyan hover:underline">{l.label} ↗</a>)}</dd></div>
                )}
              </dl>
            </aside>
          )}
        </div>

        {/* gallery */}
        {gallery.length > 0 && (
          <section className="mt-10">
            <Eyebrow>{c.ui.gallery}</Eyebrow>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <li key={g.n} className="pop aspect-[4/3] overflow-hidden rounded-3xl border border-line transition hover:scale-[1.02] hover:border-cyan"><Photo src={g.src} name={`${slug}-${g.n}`} alt={`${item.title} ${g.n}`} /></li>
              ))}
            </ul>
          </section>
        )}

        {/* more */}
        {related.length > 0 && (
          <section className="mt-12">
            <Eyebrow>{c.ui.more}</Eyebrow>
            <ul className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="pop">
                  {isProject ? <ProjectCard item={r} href={href(r)} ui={c.ui} /> : (
                    <Link href={href(r)} className="tile"><span className="font-semibold"><Emo>{r.emoji}</Emo> {r.title}</span> {arrow}</Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

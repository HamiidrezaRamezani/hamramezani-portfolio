import type { Metadata } from "next";
import { Atmosphere, SiteFooter, SiteHeader } from "@/components/Chrome";
import { Avatar } from "@/components/Avatar";
import { Photo } from "@/components/Photo";
import { Chips, Draft, Eyebrow } from "@/components/bits";
import { CONTENT } from "@/content";
import { image } from "@/lib/media";
import { resolve } from "@/lib/locale";
import { LOCALES, absoluteUrl } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolve(params);
  const c = CONTENT[locale];
  return {
    title: `${c.about.title} — ${c.hero.nick}`,
    description: c.about.text,
    alternates: { canonical: absoluteUrl(`/${locale}/about`), languages: Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}/about`)])) },
  };
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolve(params);
  const c = CONTENT[locale];
  const s = c.story;
  const moments = [1, 2, 3, 4, 5, 6].map((n) => ({ n, src: image(`about-${n}`) }));
  const shown = moments.some((m) => m.src) ? moments.filter((m) => m.src) : process.env.NODE_ENV !== "production" ? moments.slice(0, 3) : [];
  const to = (section: string) => (i: { slug?: string }) => `/${locale}/${section}/${i.slug}`;

  return (
    <>
      <Atmosphere />
      <SiteHeader locale={locale} path="/about" />
      <main id="main" className="mx-auto max-w-4xl px-5 pb-12 pt-12">
        {/* intro */}
        <section className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <div className="mx-auto rise"><Avatar alt={c.hero.photoAlt} /></div>
          <div className="rise" style={{ ["--d" as string]: ".12s" }}>
            <Eyebrow>{c.about.title}</Eyebrow>
            <h1 className="flex flex-wrap items-center gap-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{s.title} {s.draft && <Draft ui={c.ui} />}</h1>
            <p className="mt-3 text-lg text-muted">{s.intro}</p>
            <p className="mt-5 leading-relaxed">{c.about.text}</p>
          </div>
        </section>

        {/* path so far */}
        <section className="mt-20">
          <ol className="timeline space-y-10">
            {s.chapters.map((ch, i) => {
              const src = image(`story-${i + 1}`);
              return (
                <li key={ch.label} className="pop relative">
                  <span className="node" aria-hidden="true" />
                  <div className="card flat" data-a={i % 2 ? "violet" : "cyan"}>
                    <div className={src || process.env.NODE_ENV !== "production" ? "grid gap-6 md:grid-cols-[1.2fr_1fr]" : ""}>
                      <div>
                        <p className="eyebrow">{ch.label}</p>
                        <h2 className="mt-1 text-2xl font-bold">{ch.title}</h2>
                        <p className="mt-3 leading-relaxed text-muted">{ch.text}</p>
                      </div>
                      {(src || process.env.NODE_ENV !== "production") && <div className="aspect-[4/3] overflow-hidden rounded-2xl"><Photo src={src} name={`story-${i + 1}`} alt={ch.title} /></div>}
                    </div>
                  </div>
                </li>
              );
            })}
            <li className="pop relative">
              <span className="node" aria-hidden="true" style={{ borderColor: "var(--color-violet)", boxShadow: "0 0 16px var(--color-violet)" }} />
              <div className="card flat" data-a="violet">
                <p className="eyebrow">→</p>
                <h2 className="mt-1 text-2xl font-bold">{s.nextTitle}</h2>
                <p className="mt-3 text-muted">{s.nextText}</p>
              </div>
            </li>
            <li className="pop relative">
              <span className="node" aria-hidden="true" />
              <p className="neon-text text-3xl font-extrabold">{s.goesOnTitle}</p>
              <p className="mt-2 max-w-xl text-muted">{s.goesOnText}</p>
            </li>
          </ol>
        </section>

        {/* moments */}
        {shown.length > 0 && (
          <section className="mt-20">
            <Eyebrow>{s.momentsTitle}</Eyebrow>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {shown.map((m) => (
                <li key={m.n} className="pop aspect-square overflow-hidden rounded-3xl border border-line transition hover:scale-[1.02] hover:border-cyan"><Photo src={m.src} name={`about-${m.n}`} alt="" /></li>
              ))}
            </ul>
          </section>
        )}

        {/* at a glance */}
        <section className="card pop mt-20" data-a="cyan">
          <Eyebrow>{s.factsTitle}</Eyebrow>
          <div className="grid gap-7 md:grid-cols-2">
            {([["loves", c.loves], ["sport", c.sport], ["learning", c.learning], ["skills", c.skills]] as const).map(([key, g]) => (
              <div key={key}>
                <h2 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-muted">{g.title} {g.draft && <Draft ui={c.ui} />}</h2>
                <Chips items={g.items} href={to(key)} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

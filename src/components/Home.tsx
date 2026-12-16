import Link from "next/link";
import { CONTACTS, HERO_KEYS, type ContactKey } from "@/config/contacts";
import { CONTENT } from "@/content";
import type { Locale } from "@/lib/site";
import { Avatar } from "./Avatar";
import { Atmosphere, SiteFooter, SiteHeader } from "./Chrome";
import { Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";
import { Chips, Draft, Eyebrow, Tiles, arrow } from "./bits";

export const contactHref = (k: ContactKey) => {
  const v = CONTACTS[k];
  return v ? (k === "email" ? `mailto:${v}` : v) : null;
};

export function Home({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  const to = (section: string) => (i: { slug?: string }) => `/${locale}/${section}/${i.slug}`;

  return (
    <>
      <Atmosphere />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-bg">{c.ui.skip}</a>
      <SiteHeader locale={locale} />

      <main id="main" className="mx-auto max-w-4xl px-5 pb-12">
        {/* ── hero ── */}
        <section className="parallax flex flex-col items-center pb-16 pt-10 text-center md:pt-14">
          <div className="rise relative" style={{ ["--d" as string]: ".05s" }}>
            <Avatar alt={c.hero.photoAlt} />
            <span aria-hidden="true" className="wave absolute -bottom-1 -end-2 text-4xl">👋</span>
          </div>

          <h1 className="rise mt-9 text-4xl font-extrabold leading-[1.2] tracking-tight sm:text-6xl" style={{ ["--d" as string]: ".15s" }}>
            <span className="block text-xl font-medium text-muted sm:text-2xl">{c.hero.hi}</span>
            {c.hero.name}
          </h1>
          <p className="rise mt-4 text-lg text-muted" style={{ ["--d" as string]: ".22s" }}>
            {c.hero.nickLabel} <span className="neon-text text-2xl font-bold">{c.hero.nick}</span>
          </p>
          <p className="rise mt-5 max-w-xl text-lg text-muted sm:text-xl" style={{ ["--d" as string]: ".3s" }}>{c.hero.tagline}</p>

          <ul className="rise mt-8 flex gap-3" style={{ ["--d" as string]: ".38s" }}>
            {HERO_KEYS.map((k) => {
              const h = contactHref(k);
              const label = c.connect.labels[k] ?? k;
              return (
                <li key={k}>
                  {h ? (
                    <a href={h} target="_blank" rel="noopener noreferrer" className="btn-round" aria-label={label} title={label}><Icon name={k} /></a>
                  ) : (
                    <span className="btn-round" data-empty="" role="img" aria-label={`${label} — ${c.connect.unset}`} title={`${label} — ${c.connect.unset}`}><Icon name={k} /></span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="space-y-6">
          {/* ── 01 about ── */}
          <section className="card pop" data-a="cyan">
            <Eyebrow n="01">{c.about.title}</Eyebrow>
            <div className="grid gap-8 md:grid-cols-[1.15fr_1fr]">
              <div>
                <p className="text-[1.08rem] leading-relaxed">{c.about.text}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/${locale}/about`} className="btn-neon">{c.ui.readStory} {arrow}</Link>
                  <Link href={`/${locale}/cv`} className="pill !inline-flex !py-2.5">{c.ui.cv} {arrow}</Link>
                </div>
              </div>
              <div className="space-y-5">
                {([["loves", c.loves], ["sport", c.sport], ["learning", c.learning]] as const).map(([key, g]) => (
                  <div key={key}>
                    <h3 className="mb-2.5 text-sm font-semibold text-muted">{g.title}</h3>
                    <Chips items={g.items} href={to(key)} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 02 what I do ── */}
          <section className="card pop" data-a="violet">
            <Eyebrow n="02">{c.doing.title}</Eyebrow>
            <Tiles items={c.doing.items} href={to("doing")} />
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.6fr]">
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">{c.skills.title} {c.skills.draft && <Draft ui={c.ui} />}</h3>
                <Chips items={c.skills.items} href={to("skills")} />
              </div>
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">{c.help.title} {c.help.draft && <Draft ui={c.ui} />}</h3>
                <Tiles items={c.help.items} href={to("help")} />
              </div>
            </div>
          </section>

          {/* ── 03 projects (scrolls sideways; grows without growing the page) ── */}
          <section className="card pop" data-a="cyan">
            <div className="mb-4 flex items-end justify-between gap-3">
              <Eyebrow n="03">{c.projects.title}</Eyebrow>
              <Link href={`/${locale}/projects`} className="chip mb-3 text-sm">{c.ui.seeAll} {arrow}</Link>
            </div>
            <ul className="rail" tabIndex={0} aria-label={c.projects.title}>
              {c.projects.items.map((p) => (
                <li key={p.slug}><ProjectCard item={p} href={`/${locale}/projects/${p.slug}`} ui={c.ui} /></li>
              ))}
            </ul>
          </section>

          {/* ── 04 connect ── */}
          <section id="connect" className="card pop scroll-mt-6" data-a="violet">
            <Eyebrow n="04">{c.connect.title}</Eyebrow>
            <p className="mb-5 text-muted">{c.connect.text}</p>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {(Object.keys(CONTACTS) as ContactKey[]).map((k) => {
                const h = contactHref(k);
                const label = c.connect.labels[k] ?? k;
                return (
                  <li key={k}>
                    {h ? (
                      <a href={h} target={k === "email" ? undefined : "_blank"} rel="noopener noreferrer" className="pill"><Icon name={k} />{label}</a>
                    ) : (
                      <span className="pill" data-empty=""><Icon name={k} />{label}<span className="ms-auto text-xs">{c.connect.unset}</span></span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

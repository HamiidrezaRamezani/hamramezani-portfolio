import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { CV } from "@/content/cv";
import { resolve } from "@/lib/locale";
import { LOCALES, absoluteUrl, withBasePath, type Locale } from "@/lib/site";

const H = ({ children }: { children: string }) => <h2 className="cv-h">{children}</h2>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolve(params);
  const cv = CV[locale];
  return {
    title: `${cv.name} — CV`,
    description: cv.summary.slice(0, 160),
    alternates: { canonical: absoluteUrl(`/${locale}/cv`), languages: Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}/cv`)])) },
  };
}

export default async function CvPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolve(params);
  const cv = CV[locale];
  const L = cv.labels;
  const other: Locale = locale === "en" ? "fa" : "en";

  return (
    <div className="cv-page" data-locale={locale}>
      <div className="cv-bar mx-auto flex max-w-[860px] flex-wrap items-center justify-between gap-3 px-5 pt-6">
        <Link href={`/${locale}`} className="chip"><span aria-hidden="true" className="rtl:-scale-x-100">←</span>{L.back}</Link>
        <div className="flex flex-wrap items-center gap-2">
          <PrintButton label={L.print} />
          <a href={withBasePath(cv.pdf)} download className="btn-neon !px-4 !py-1.5 text-sm">{L.download}</a>
          <Link href={`/${other}/cv`} hrefLang={other} lang={other} className="chip">{other === "fa" ? "فارسی" : "English"}</Link>
        </div>
      </div>

      <main id="main">
        <article className="cv-sheet" lang={locale}>
          <header className="cv-head">
            <h1>{cv.name}</h1>
            <p className="cv-title">{cv.title}</p>
            <ul className="cv-contact">
              {cv.contact.map((c) => (
                <li key={c.label}>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</li>
              ))}
            </ul>
          </header>

          <section><H>{L.summary}</H><p className="cv-text">{cv.summary}</p></section>

          <section>
            <H>{L.experience}</H>
            <ol className="cv-jobs">
              {cv.experience.map((j) => (
                <li key={`${j.org}-${j.period}`} className="cv-job">
                  <div className="cv-when">{j.period}</div>
                  <div>
                    <p className="cv-role"><strong>{j.role}</strong> · {j.org}<span className="cv-place"> — {j.place}</span></p>
                    <ul className="cv-points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    {j.stack && <p className="cv-stack"><em>{L.stack}:</em> {j.stack}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <H>{L.products}</H>
            <ul className="cv-points cv-plain">
              {cv.products.map((p) => (
                <li key={p.name}><strong>{p.name}</strong> — {p.text} <a href={p.href}>{p.href.replace(/^https?:\/\//, "")}</a></li>
              ))}
            </ul>
          </section>

          <section>
            <H>{L.skills}</H>
            <dl className="cv-skills">
              {cv.skills.map((s) => (<div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>))}
            </dl>
          </section>

          <div className="cv-cols">
            <section>
              <H>{L.education}</H>
              {cv.education.map((e) => (<p key={e.degree} className="cv-text"><strong>{e.degree}</strong><br />{e.school}<br /><span className="cv-place">{e.period}</span></p>))}
              <H>{L.languages}</H>
              <ul className="cv-points cv-plain">{cv.languages.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            <section>
              <H>{L.courses}</H>
              <ul className="cv-points cv-plain">{cv.courses.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          </div>
        </article>
        <p className="cv-bar pb-10 text-center text-sm text-muted">{L.updated}: {cv.updated}</p>
      </main>
    </div>
  );
}

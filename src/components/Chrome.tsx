import Link from "next/link";
import { CONTENT } from "@/content";
import type { Locale } from "@/lib/site";
import { FX } from "./FX";

/** Background atmosphere + scroll progress + pointer effects. */
export function Atmosphere() {
  return (
    <>
      <div aria-hidden="true">
        <i className="glow" style={{ width: 420, height: 420, background: "var(--color-cyan)", top: -140, insetInlineEnd: -80 }} />
        <i className="glow" style={{ width: 460, height: 460, background: "var(--color-violet)", bottom: -160, insetInlineStart: -120 }} />
        <div className="cursor-glow" />
        <div className="progress" />
      </div>
      <FX />
    </>
  );
}

export function SiteHeader({ locale, path = "", wide = false }: { locale: Locale; path?: string; wide?: boolean }) {
  const c = CONTENT[locale];
  const other: Locale = locale === "en" ? "fa" : "en";
  return (
    <header className={`mx-auto flex items-center justify-between gap-3 px-5 pt-6 ${wide ? "max-w-5xl" : "max-w-4xl"}`}>
      <Link href={`/${locale}`} className="text-xl font-extrabold tracking-tight">
        <span aria-hidden="true" className="neon-text me-1.5">✦</span>{locale === "en" ? "Ham" : "هام"}
      </Link>
      <nav className="flex items-center gap-2 text-sm">
        <Link href={`/${locale}/about`} className="chip hidden sm:inline-flex">{c.ui.about}</Link>
        <Link href={`/${locale}/projects`} className="chip hidden sm:inline-flex">{c.ui.projects}</Link>
        <Link href={`/${locale}/cv`} className="chip hidden sm:inline-flex">{c.ui.cv}</Link>
        <Link href={`/${locale}#connect`} className="chip">{c.ui.connect}</Link>
        <Link href={`/${other}${path}`} hrefLang={other} lang={other} className="chip" title={c.ui.switchTo}>{other === "fa" ? "فارسی" : "EN"}</Link>
      </nav>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="pb-10 pt-4 text-center text-sm text-muted">
      <p><span aria-hidden="true" className="neon-text">✦</span> {CONTENT[locale].ui.footer}</p>
    </footer>
  );
}

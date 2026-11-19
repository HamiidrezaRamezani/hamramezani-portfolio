import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Locale, SiteSettings } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { fmt } from "@/i18n/format";
import { localizePath } from "@/i18n/routes";
import { NAV_ITEMS } from "@/lib/nav";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

export function Footer({ locale, t, settings }: { locale: Locale; t: Messages; settings: SiteSettings }) {
  const year = new Date().getUTCFullYear();
  const home = localizePath(locale, "/");
  const active = settings.socials.filter((s) => s.url);
  return (
    <footer className="hairline-t relative overflow-hidden bg-ink/40">
      <div className="container-site relative pt-14 pb-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark name={settings.siteName} href={home} />
            <p className="lead mt-6 max-w-sm text-[1.05rem]">{t.footer.tagline}</p>
            <div className="mt-8"><LanguageSwitcher showLabels /></div>
          </div>

          <nav aria-label={t.footer.explore} className="md:col-span-4">
            <h2 className="eyebrow mb-6">{t.footer.explore}</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map((i) => (
                <li key={i.id}><Link href={`${home}#${i.id}`} className="text-[0.95rem] text-ice/75 transition-colors hover:text-accent">{i.label(t)}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow mb-6">{t.footer.connect}</h2>
            {settings.email && <p className="mb-4"><a href={`mailto:${settings.email}`} dir="ltr" className="text-[0.95rem] text-ice/75 transition-colors hover:text-accent">{settings.email}</a></p>}
            {active.length > 0 && (
              <ul className="flex flex-wrap gap-3">
                {active.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="flex size-11 items-center justify-center rounded-[3px] border border-line-strong text-ice/80 transition-colors hover:border-accent hover:text-accent">
                      <SocialIcon platform={s.platform} size={20} />
                      <span className="sr-only">{s.label} ({t.a11y.external})</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Oversized typographic wordmark — purely decorative */}
        <p aria-hidden="true" className="fade-edges pointer-events-none mt-16 select-none whitespace-nowrap text-center font-display leading-none text-ice/[0.045] [font-size:clamp(3.5rem,13.5vw,13rem)] [html[lang=fa]_&]:font-extrabold [html[lang=fa]_&]:[font-size:clamp(3rem,11vw,10rem)]">
          {settings.siteName}
        </p>

        <div className="hairline-t mt-6 flex flex-col gap-4 pt-6 text-[0.8125rem] text-slate md:flex-row md:items-center md:justify-between">
          <p>{fmt(t.footer.rights, { year: new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-GB", { useGrouping: false }).format(year) })}</p>
          <a href="#top" className="inline-flex items-center gap-2 text-ice/70 transition-colors hover:text-accent">
            {t.footer.backToTop}<ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

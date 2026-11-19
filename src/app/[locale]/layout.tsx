import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/vazirmatn/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@/styles/globals.css";

import { getContent } from "@/content";
import { LOCALES } from "@/content/types";
import { LOCALE_META, isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { I18nProvider } from "@/i18n/provider";
import { localizePath } from "@/i18n/routes";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { getAlternatesMap } from "@/lib/alternates";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#0B0F14", colorScheme: "dark", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const settings = await getContent().getSettings(locale);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: settings.siteName,
    title: { default: settings.siteName, template: `%s — ${settings.siteName}` },
    description: settings.description,
    formatDetection: { telephone: false, email: false },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getMessages(locale);
  const [settings, alternates] = await Promise.all([getContent().getSettings(locale), getAlternatesMap()]);
  const meta = LOCALE_META[locale];

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.siteName,
    url: absoluteUrl(localizePath(locale, "/")),
    description: settings.description,
    jobTitle: settings.tagline,
    ...(settings.socials.some((s) => s.url) ? { sameAs: settings.socials.filter((s) => s.url).map((s) => s.url) } : {}),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.siteName,
    url: absoluteUrl(localizePath(locale, "/")),
    inLanguage: LOCALES.map((l) => LOCALE_META[l].htmlLang),
  };

  return (
    <html lang={meta.htmlLang} dir={meta.dir} suppressHydrationWarning>
      <body id="top">
        <I18nProvider locale={locale} messages={t} alternates={alternates}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:bg-ice focus:px-4 focus:py-3 focus:text-obsidian"
          >
            {t.nav.skip}
          </a>
          <MotionProvider>
            <Header siteName={settings.siteName} />
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer locale={locale} t={t} settings={settings} />
          </MotionProvider>
        </I18nProvider>
        <JsonLd data={person} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}

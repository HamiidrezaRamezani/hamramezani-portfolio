import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/vazirmatn/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "@/styles/globals.css";
import { CONTACTS } from "@/config/contacts";
import { CONTENT } from "@/content";
import { DIR, LOCALES, SITE_URL, absoluteUrl, isLocale } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#07070c", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = CONTENT[locale].meta;
  const languages = { ...Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}`)])), "x-default": absoluteUrl("/en") };
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: { canonical: absoluteUrl(`/${locale}`), languages },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
    openGraph: { title: m.title, description: m.description, url: absoluteUrl(`/${locale}`), type: "website", locale: locale === "fa" ? "fa_IR" : "en_US", images: [{ url: absoluteUrl("/og.png").replace(/\/$/, ""), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const same = Object.entries(CONTACTS).filter(([k, v]) => v && k !== "email").map(([, v]) => v);
  const person = {
    "@context": "https://schema.org", "@type": "Person",
    name: locale === "fa" ? "هام رمضانی" : "Ham Ramezani",
    url: absoluteUrl(`/${locale}`),
    description: CONTENT[locale].meta.description,
    ...(same.length ? { sameAs: same } : {}),
  };
  return (
    <html lang={locale} dir={DIR[locale]}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

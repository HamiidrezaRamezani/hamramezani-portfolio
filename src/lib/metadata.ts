import type { Metadata } from "next";
import { LOCALE_META, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { LOCALES } from "@/content/types";
import { absoluteUrl } from "./site";

interface Args {
  locale: Locale;
  title: string;
  description: string;
  /** Path without locale, e.g. "/thinking/foo" or "/" */
  path: string;
  /** Locale → localized path for every translation that exists (hreflang). */
  alternates: Partial<Record<Locale, string>>;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Title is used as-is when true (home page). */
  absoluteTitle?: boolean;
}

export function buildMetadata({ locale, title, description, path, alternates, type = "website", publishedTime, modifiedTime, noindex, absoluteTitle }: Args): Metadata {
  const t = getMessages(locale);
  const fullTitle = absoluteTitle ? title : `${title} — ${t.meta.titleSuffix}`;
  const self = alternates[locale] ?? path;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    const p = alternates[l];
    if (p) languages[LOCALE_META[l].htmlLang] = absoluteUrl(p);
  }
  const xDefault = alternates.en ?? alternates[locale];
  if (xDefault) languages["x-default"] = absoluteUrl(xDefault);
  const image = absoluteUrl("/og.png").replace(/\/$/, "");
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(self), languages },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle, description, url: absoluteUrl(self), siteName: t.meta.titleSuffix, type,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale && alternates[l]).map((l) => LOCALE_META[l].ogLocale),
      images: [{ url: image, width: 1200, height: 630, alt: t.meta.titleSuffix }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

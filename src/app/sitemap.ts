import type { MetadataRoute } from "next";
import { getContent } from "@/content";
import { LOCALES } from "@/content/types";
import { LOCALE_META } from "@/i18n/config";
import { localizePath, STATIC_ROUTES } from "@/i18n/routes";
import { getAlternatesMap } from "@/lib/alternates";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = getContent();
  const alternatesMap = await getAlternatesMap();
  const entries: MetadataRoute.Sitemap = [];

  // Static pages: one entry per locale, each declaring every alternate.
  for (const route of STATIC_ROUTES) {
    const path = route ? `/${route}` : "/";
    const languages = Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].htmlLang, absoluteUrl(localizePath(l, path))]));
    for (const l of LOCALES) {
      entries.push({ url: absoluteUrl(localizePath(l, path)), changeFrequency: "monthly", priority: route === "" ? 1 : 0.7, alternates: { languages } });
    }
  }

  // Projects: alternates only where a translation exists.
  for (const l of LOCALES) {
    for (const p of await c.listProjects(l)) {
      const path = `/work/${p.slug}`;
      const alt = alternatesMap[localizePath(l, path)] ?? {};
      const languages = Object.fromEntries(Object.entries(alt).map(([k, v]) => [LOCALE_META[k as keyof typeof LOCALE_META].htmlLang, absoluteUrl(v)]));
      entries.push({ url: absoluteUrl(localizePath(l, path)), changeFrequency: "monthly", priority: 0.6, alternates: { languages } });
    }
  }
  return entries;
}

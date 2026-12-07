import type { MetadataRoute } from "next";
import { CONTENT, SECTION_KEYS as SECTIONS, type Item } from "@/content";
import { LOCALES, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}`)]));
  const home = LOCALES.map((l) => ({ url: absoluteUrl(`/${l}`), changeFrequency: "monthly" as const, priority: 1, alternates: { languages } }));
  const items = LOCALES.flatMap((l) =>
    SECTIONS.flatMap((s) => (CONTENT[l][s].items as Item[]).filter((i) => i.slug).map((i) => ({ url: absoluteUrl(`/${l}/${s}/${i.slug}`), changeFrequency: "monthly" as const, priority: 0.5 }))),
  );
  return [...home, ...items];
}

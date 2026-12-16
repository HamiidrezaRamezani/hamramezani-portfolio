import type { MetadataRoute } from "next";
import { CONTENT, SECTION_KEYS } from "@/content";
import { LOCALES, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const alt = (p: string) => ({ languages: Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(`/${l}${p}`)])) });
  const pages = ["", "/about", "/projects", "/cv"];
  const items = SECTION_KEYS.flatMap((s) => CONTENT.en[s].items.map((i) => `/${s}/${i.slug}`));
  return [...pages, ...items].flatMap((p) =>
    LOCALES.map((l) => ({ url: absoluteUrl(`/${l}${p}`), changeFrequency: "monthly" as const, priority: p === "" ? 1 : p.split("/").length > 2 ? 0.5 : 0.8, alternates: alt(p) })),
  );
}

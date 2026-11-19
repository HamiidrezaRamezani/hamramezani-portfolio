import { LOCALE_META, type Locale } from "./config";

export function formatNumber(n: number, locale: Locale): string {
  return new Intl.NumberFormat(LOCALE_META[locale].intl, { useGrouping: false }).format(n);
}

/** Tiny `{token}` interpolation for localized strings. Numbers are formatted per locale. */
export function fmt(template: string, values: Record<string, string | number>, locale?: Locale): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => {
    const v = values[k];
    if (v === undefined) return `{${k}}`;
    return typeof v === "number" && locale ? formatNumber(v, locale) : String(v);
  });
}

/** Zero-padded ordinal for editorial numbering: 01 / ۰۱ */
export function formatIndex(n: number, locale: Locale): string {
  return formatNumber(n, locale).padStart(2, locale === "fa" ? "۰" : "0");
}

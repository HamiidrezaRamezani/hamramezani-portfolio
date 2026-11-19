import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/vazirmatn/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { BASE_PATH, IS_EXPORT } from "@/lib/site";

export const metadata: Metadata = { title: "404 — Ham Ramezani", robots: { index: false } };

/** Bilingual 404 for URLs outside any locale. (Inside a locale, [locale]/not-found.tsx is used.) */
export default function GlobalNotFound() {
  const slash = IS_EXPORT ? "/" : "";
  return (
    <html lang="en" dir="ltr">
      <body>
        <main className="grid min-h-screen place-items-center px-6 text-center">
          <div>
            <p className="eyebrow">404</p>
            <h1 className="display-lg mt-4">This page wandered off.</h1>
            <p dir="rtl" lang="fa" className="mt-3 text-xl text-ice/70">این صفحه سرگردان شد.</p>
            <p className="mt-10 flex items-center justify-center gap-4">
              <a href={`${BASE_PATH}/en${slash}`} className="inline-flex h-12 items-center rounded-[3px] bg-ice px-6 font-medium text-obsidian">English home</a>
              <a href={`${BASE_PATH}/fa${slash}`} lang="fa" className="inline-flex h-12 items-center rounded-[3px] border border-line-strong px-6 font-medium">صفحه‌ی اصلی فارسی</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}

import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/vazirmatn/wght.css";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { BASE_PATH, IS_EXPORT } from "@/lib/site";

export const metadata: Metadata = { title: "404 — Ham Ramezani", robots: { index: false } };

export default function GlobalNotFound() {
  const slash = IS_EXPORT ? "/" : "";
  return (
    <html lang="en" dir="ltr">
      <body>
        <main className="grid min-h-screen place-items-center px-6 text-center">
          <div>
            <p className="text-7xl" aria-hidden="true">🫥</p>
            <h1 className="mt-4 text-3xl font-extrabold">404</h1>
            <p className="mt-2 text-muted">This page wandered off.</p>
            <p dir="rtl" lang="fa" className="mt-1 text-muted">این صفحه سرگردان شد.</p>
            <p className="mt-8 flex justify-center gap-3">
              <a href={`${BASE_PATH}/en${slash}`} className="chip">English</a>
              <a href={`${BASE_PATH}/fa${slash}`} lang="fa" className="chip">فارسی</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/provider";
import { localizePath } from "@/i18n/routes";
import { NAV_ITEMS } from "@/lib/nav";

/**
 * Tracks which home-page section is under the middle of the viewport and publishes it as <html data-section="…">.
 * CSS does the rest (ambient glow colour, header highlight, side-rail dot) — no React re-renders while scrolling.
 */
export function ScrollSpy() {
  const { locale, t } = useI18n();
  const home = localizePath(locale, "/");

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section-id]"));
    if (!("IntersectionObserver" in window) || !els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) root.dataset.section = (e.target as HTMLElement).dataset.sectionId ?? "";
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    // above the first section → hero state
    const onScroll = () => { if (window.scrollY < 80) delete root.dataset.section; };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); delete root.dataset.section; };
  }, []);

  return (
    <nav aria-label={t.nav.sections} className="rail fixed end-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ul>
        {NAV_ITEMS.map((n) => (
          <li key={n.id}>
            <Link href={`${home}#${n.id}`} data-id={n.id}>
              <span aria-hidden="true">{n.label(t)}</span>
              <span className="sr-only">{n.label(t)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

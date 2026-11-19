"use client";

import { useEffect } from "react";

/** Feeds the pointer position to `.tile` cards (CSS draws the soft light). One passive listener for the whole page. */
export function PointerGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const tile = (e.target as HTMLElement | null)?.closest<HTMLElement>(".tile");
      if (!tile) return;
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
      tile.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

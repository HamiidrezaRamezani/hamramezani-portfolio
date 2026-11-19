"use client";

import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "framer-motion";

/** Wraps the portrait: it drifts slower than the page and the floating chips move against it (depth, restrained). */
export function HeroVisual({ children, chips }: { children: ReactNode; chips: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yChip = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 3]);
  const positions = ["top-[8%] -start-4 md:-start-10", "top-[44%] -end-3 md:-end-8", "bottom-[10%] -start-2 md:-start-8"];
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[26rem] md:max-w-none">
      <m.div style={{ y, rotate: rot }} className="relative">{children}</m.div>
      {chips.slice(0, 3).map((c, i) => (
        <m.span
          key={c}
          aria-hidden="true"
          style={{ y: yChip }}
          className={`absolute ${positions[i]} art-in rounded-full border border-line-strong bg-obsidian/80 px-3.5 py-1.5 font-mono text-[0.75rem] text-ice/90 shadow-[0_8px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur [html[lang=fa]_&]:font-sans [html[lang=fa]_&]:text-[0.85rem]`}
        >
          {c}
        </m.span>
      ))}
    </div>
  );
}

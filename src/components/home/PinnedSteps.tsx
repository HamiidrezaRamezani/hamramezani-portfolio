"use client";

import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import type { ProfileCard } from "@/content/types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { IsoScene } from "@/components/art/IsoScene";
import { useI18n } from "@/i18n/provider";
import { formatIndex, fmt } from "@/i18n/format";
import { cn } from "@/lib/cn";

/**
 * Scroll-driven story. On md+ the stage is pinned while the page scrolls through it and the step changes with progress
 * (text + generative scene cross-fade). Below md it is a normal stacked list — same DOM, no duplicate content.
 */
export function PinnedSteps({ steps, title }: { steps: ProfileCard[]; title: string }) {
  const { locale, t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = steps.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.max(0, Math.min(n - 1, Math.floor(v * n * 0.999)))));

  // Scenes get calmer as the process advances: many tall blocks → few, clean ones.
  const scene = (i: number) => ({ seed: 21 + i * 4, n: Math.max(3, 7 - i * 1.4 | 0), maxHeight: Math.max(2, 6 - i) });

  return (
    <div ref={ref} style={{ ["--n" as string]: n }} className="md:h-[calc(var(--n)*85svh+30svh)]">
      <div className="md:sticky md:top-24 md:h-[calc(100svh-8rem)]">
        <div className="grid h-full items-center gap-10 md:grid-cols-12">
          {/* Scenes */}
          <div aria-hidden="true" className="relative hidden h-full max-h-[34rem] md:col-span-6 md:block">
            {steps.map((_, i) => {
              const s = scene(i);
              return (
                <div key={i} data-active={i === active} className="scene absolute inset-0">
                  <IsoScene seed={s.seed} n={s.n} tile={46} maxHeight={s.maxHeight} className="h-full w-full" />
                </div>
              );
            })}
            <p className="eyebrow absolute start-0 top-0">{title}</p>
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3">
              {steps.map((_, i) => (
                <span key={i} className="h-px flex-1 bg-line-strong">
                  <span className={cn("block h-px bg-accent transition-all duration-700", i <= active ? "w-full" : "w-0")} />
                </span>
              ))}
            </div>
          </div>

          {/* Steps */}
          <ol className="relative space-y-10 md:col-span-6 md:h-[22rem] md:space-y-0 lg:col-span-5 lg:col-start-8">
            {steps.map((s, i) => (
              <li key={s.title} data-active={i === active} data-past={i < active} className="step">
                <p className="eyebrow mb-5 flex items-center gap-3">
                  <span className="num text-accent">{formatIndex(i + 1, locale)}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                  <span className="hidden md:inline">{fmt(t.approach.stepOf, { n: i + 1, total: n }, locale)}</span>
                </p>
                <div className="mb-5 flex size-12 items-center justify-center rounded-full border border-line-strong text-accent">
                  <DynamicIcon name={s.icon} size={22} />
                </div>
                <h3 className="display-md">{s.title}</h3>
                <p className="lead mt-4 max-w-md">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

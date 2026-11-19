import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/lib/nav";

/** A home-page section: anchor target for the nav, and the unit <ScrollSpy> tracks. */
export function Section({ id, children, className, labelledBy }: { id: SectionId; children: ReactNode; className?: string; labelledBy?: string }) {
  return (
    <section id={id} data-section-id={id} aria-labelledby={labelledBy ?? `${id}-title`} className={cn("section hairline-t relative", className)}>
      {children}
    </section>
  );
}

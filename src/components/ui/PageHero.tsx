import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface Props {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  crumbLabel?: string;
  aside?: ReactNode;
  children?: ReactNode;
}

/** Shared opener for inner pages: grid-lined field, breadcrumb, h1, lead. Keeps all pages visually consistent. */
export function PageHero({ eyebrow, title, lead, crumbs, crumbLabel = "Breadcrumb", aside, children }: Props) {
  return (
    <section className="grid-lines hairline-b relative pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="container-site">
        {crumbs && <Breadcrumbs items={crumbs} label={crumbLabel} />}
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9 lg:col-span-8">
            {eyebrow && (
              <p className="eyebrow hero-in mb-6 flex items-center gap-4" style={{ ["--i" as string]: 0 }}>
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                {eyebrow}
              </p>
            )}
            <h1 className="display-xl hero-in" style={{ ["--i" as string]: 1 }}>{title}</h1>
            {lead && <p className="lead hero-in mt-7 max-w-2xl" style={{ ["--i" as string]: 2 }}>{lead}</p>}
          </div>
          {aside && <div className="md:col-span-3 lg:col-span-4 md:justify-self-end">{aside}</div>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

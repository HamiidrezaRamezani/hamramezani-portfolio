import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import type { ProjectWithMedia } from "@/lib/project-media";
import { Cover } from "@/components/ui/Cover";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

const STATUS_DOT: Record<string, string> = { live: "bg-emerald-400", "in-progress": "bg-amber-300", concept: "bg-slate" };

export function StatusPill({ status, t }: { status: ProjectWithMedia["status"]; t: Messages }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8rem] text-ice/80">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", STATUS_DOT[status])} />
      {t.work.status[status]}
    </span>
  );
}

/** Large editorial row for featured projects. `flip` alternates the image side. */
export function ProjectRow({ project, t, locale, flip }: { project: ProjectWithMedia; t: Messages; locale: Locale; flip?: boolean }) {
  const href = localizePath(locale, `/work/${project.slug}`);
  return (
    <article className="card-link reveal grid items-center gap-8 rounded-[4px] border border-line bg-ink/40 p-4 md:grid-cols-12 md:gap-12 md:p-6">
      <Link href={href} className={cn("group relative block overflow-hidden rounded-[3px] md:col-span-7", flip && "md:order-2")} aria-label={project.title}>
        <Cover image={project.cover} src={project.coverSrc} decorative className="aspect-[16/11]" />
      </Link>
      <div className={cn("md:col-span-5", flip && "md:order-1")}>
        <p className="eyebrow mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.kind}
          <StatusPill status={project.status} t={t} />
          {project.sample && <SampleBadge label={t.common.sample} title={t.common.sampleTitle} />}
        </p>
        <h3 className="display-md"><Link href={href} className="after:absolute after:inset-0">{project.title}</Link></h3>
        <p className="lead mt-4">{project.tagline}</p>
        {project.stack.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{project.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>}
        <span className="mt-7 inline-flex items-center gap-2 text-[0.95rem] text-accent">
          {t.work.viewProject}<ArrowUpRight aria-hidden="true" size={16} className="flip-rtl" />
        </span>
      </div>
    </article>
  );
}

/** Compact card for work samples and "more projects". */
export function ProjectCard({ project, t, locale }: { project: ProjectWithMedia; t: Messages; locale: Locale }) {
  const href = localizePath(locale, `/work/${project.slug}`);
  return (
    <article className="card-link reveal flex flex-col overflow-hidden rounded-[4px] border border-line bg-ink/40">
      <Cover image={project.cover} src={project.coverSrc} decorative className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          {project.kind}
          {project.sample && <SampleBadge label={t.common.sample} title={t.common.sampleTitle} />}
        </p>
        <h3 className="display-sm"><Link href={href} className="after:absolute after:inset-0">{project.title}</Link></h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ice/70 [html[lang=fa]_&]:leading-[2]">{project.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[0.9rem] text-accent">{t.work.viewProject}<ArrowUpRight aria-hidden="true" size={15} className="flip-rtl" /></span>
      </div>
    </article>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
  size?: "lg" | "md";
  className?: string;
  id?: string;
  badge?: ReactNode;
}

/** Editorial section opener: mono eyebrow with a rule, a large display title, optional lead and action. */
export function SectionHeader({ eyebrow, title, lead, action, badge, as: Tag = "h2", size = "lg", className, id }: Props) {
  return (
    <header className={cn("mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        {eyebrow && (
          <p className="eyebrow mb-5 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {eyebrow}
            {badge}
          </p>
        )}
        <Tag id={id} className={size === "lg" ? "display-lg" : "display-md"}>{title}</Tag>
        {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
      </div>
      {action && <div className="md:col-span-4 md:justify-self-end">{action}</div>}
    </header>
  );
}

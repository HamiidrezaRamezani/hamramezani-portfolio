import Link from "next/link";
import type { Content, Item } from "@/content";
import { arrow } from "./bits";

export function ProjectCard({ item, href, ui }: { item: Item; href: string; ui: Content["ui"] }) {
  return (
    <Link href={href} className="tile group flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="emo-box emo !grid">{item.emoji}</span>
        <span className="flex flex-wrap justify-end gap-1.5">
          {item.kind && <span className="tag">{ui.kinds[item.kind]}</span>}
          {item.status && <span className={`tag ${item.status === "live" ? "on" : ""}`}>{ui.statuses[item.status]}</span>}
        </span>
      </div>
      <div>
        <p className="text-lg font-bold leading-snug">{item.title} {arrow}</p>
        {item.text && <p className="mt-1 text-[.93rem] leading-snug text-muted">{item.text}</p>}
      </div>
    </Link>
  );
}

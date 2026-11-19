import type { Messages } from "@/i18n/messages";

/** One-page portfolio: every item is a section of the home page. */
export const SECTION_IDS = ["about", "approach", "services", "work", "interests", "resume", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export interface NavItem { id: SectionId; label: (t: Messages) => string }

export const NAV_ITEMS: NavItem[] = SECTION_IDS.map((id) => ({ id, label: (t) => t.nav[id] }));

/** Shown inline on wide screens; everything lives in the full-screen menu. */
export const PRIMARY_IDS: SectionId[] = ["about", "services", "work", "resume", "contact"];

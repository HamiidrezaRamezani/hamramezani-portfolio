import type { ContactKey } from "@/config/contacts";

/** Tiny outline icons (brand glyphs are not in most icon sets, so they are drawn here). */
export function Icon({ name, size = 22 }: { name: ContactKey; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "instagram": return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.8v.01" /></svg>;
    case "youtube": return <svg {...p}><rect x="2.5" y="5.5" width="19" height="13" rx="4.5" /><path d="m10 9.4 5 2.6-5 2.6z" /></svg>;
    case "website": return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" /></svg>;
    case "x": return <svg {...p}><path d="M4 4l16 16M20 4 4 20" /></svg>;
    case "linkedin": return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10.5V16M8 7.8v.01M12 16v-5.5M12 13c0-1.7 1-2.7 2.4-2.7S17 11.3 17 13v3" /></svg>;
    case "telegram": return <svg {...p}><path d="M21 4 3 11l5.5 2L10 19l3-3.5 4.5 3.3z" /><path d="m8.5 13 8-5.5" /></svg>;
    case "whatsapp": return <svg {...p}><path d="M4 20l1.2-4A8.5 8.5 0 1 1 8 18.8z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" /></svg>;
    case "github": return <svg {...p}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.700-.3 5.500-1.300 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.300 4.300 0 0 0-.1-3.200s-1-.3-3.300 1.200a11.400 11.400 0 0 0-6 0C6.700 2.900 5.700 3.200 5.700 3.200a4.300 4.300 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.300 9.600c0 4.700 2.800 5.700 5.500 6A2.800 2.800 0 0 0 9 17.800V21" /></svg>;
    case "email": return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="3.5" /><path d="m4 8 8 5.500L20 8" /></svg>;
  }
}

/**
 * ✏️  YOUR LINKS — the only file you need to edit for contact details.
 *
 * Paste full URLs. Leave "" for anything you don't use yet: it then shows as a soft
 * "soon" bubble instead of a dead link. (Delete a line to hide it completely.)
 *
 *   instagram  https://www.instagram.com/your-id
 *   youtube    https://www.youtube.com/@your-channel
 *   website    https://your-other-site.com
 *   x          https://x.com/your-id
 *   linkedin   https://www.linkedin.com/in/your-id
 *   telegram   https://t.me/your-id
 *   whatsapp   https://wa.me/98912XXXXXXX     (country code, no + or spaces)
 *   github     https://github.com/your-id
 *   email      you@example.com
 */
export const CONTACTS = {
  instagram: "https://www.instagram.com/codingwithham",
  youtube: "",
  website: "",
  x: "",
  linkedin: "https://www.linkedin.com/in/hamramezani",
  telegram: "",
  whatsapp: "",
  github: "https://github.com/HamiidrezaRamezani",
  email: "",
} as const;

export type ContactKey = keyof typeof CONTACTS;

/** The first four are shown as round buttons under the name; all of them appear in the contact card. */
export const HERO_KEYS: ContactKey[] = ["instagram", "youtube", "website", "x"];

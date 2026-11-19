/**
 * ✏️  YOUR CONTACT DETAILS — edit this file.
 *
 * Paste full URLs (https://…). Leave a value empty ("") if you don't use that channel yet:
 * the site then shows it as "not added yet" instead of a dead link. Delete a line to hide the channel completely.
 *
 *   linkedin   https://www.linkedin.com/in/your-id
 *   youtube    https://www.youtube.com/@your-channel      (Mythicany or your own)
 *   instagram  https://www.instagram.com/your-id
 *   whatsapp   https://wa.me/98912XXXXXXX                  (country code, no + or spaces)
 *   telegram   https://t.me/your-id
 *   github     https://github.com/your-id
 *
 * (For a CMS-driven setup these come from WordPress instead — see docs/WORDPRESS.md.)
 */
export const CONTACTS = {
  email: "",
  linkedin: "",
  youtube: "",
  instagram: "",
  whatsapp: "",
  telegram: "",
  github: "",
} as const;

export type ContactKey = keyof typeof CONTACTS;

import "server-only";
import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "./site";

/**
 * Drop-in media by convention — no code or config changes needed.
 * Put files in /public/images and they are picked up at build time:
 *   portrait.jpg           hero + about portrait
 *   about-1.jpg … about-3  extra photos next to the About text
 *   <project-slug>-cover.jpg   project cover        (e.g. kalamechin-cover.jpg)
 *   <project-slug>-1.jpg …     project gallery      (kalamechin-1.jpg, kalamechin-2.png …)
 * Accepted: jpg, jpeg, png, webp, avif.   Also: /public/cv.pdf → enables the "Download CV" button.
 */
const EXT = ["jpg", "jpeg", "png", "webp", "avif"];
const PUBLIC = path.join(process.cwd(), "public");

function exists(rel: string): boolean {
  try { return fs.statSync(path.join(PUBLIC, rel)).isFile(); } catch { return false; }
}

export function publicImage(name: string): string | undefined {
  for (const ext of EXT) if (exists(`images/${name}.${ext}`)) return withBasePath(`/images/${name}.${ext}`);
  return undefined;
}

/** name-1, name-2, … until the first gap. */
export function publicImageSeries(name: string, max = 8): string[] {
  const out: string[] = [];
  for (let i = 1; i <= max; i++) {
    const hit = publicImage(`${name}-${i}`);
    if (!hit) break;
    out.push(hit);
  }
  return out;
}

export function publicFile(rel: string): string | undefined {
  return exists(rel) ? withBasePath(`/${rel}`) : undefined;
}

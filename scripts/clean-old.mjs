// Removes files left over from earlier versions when a new zip was unpacked over an old folder.
// Usage:  node scripts/clean-old.mjs     (then: rm -rf .next && npm install && npm run dev)
import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const keep = new Set();
const walk = (d, out = []) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p, out); else out.push(p); } return out; };
const known = [
  "src/app/[locale]/layout.tsx", "src/app/[locale]/page.tsx", "src/app/[locale]/loading.tsx", "src/app/[locale]/error.tsx", "src/app/[locale]/not-found.tsx",
  "src/app/[locale]/about/page.tsx", "src/app/[locale]/projects/page.tsx", "src/app/[locale]/cv/page.tsx", "src/app/[locale]/[section]/[slug]/page.tsx",
  "src/app/(redirect)/layout.tsx", "src/app/(redirect)/page.tsx", "src/app/global-not-found.tsx", "src/app/robots.ts", "src/app/sitemap.ts",
  "src/components/Atmosphere.tsx", "src/components/Avatar.tsx", "src/components/Chrome.tsx", "src/components/FX.tsx", "src/components/Home.tsx", "src/components/Icon.tsx",
  "src/components/Photo.tsx", "src/components/PrintButton.tsx", "src/components/ProjectCard.tsx", "src/components/bits.tsx",
  "src/config/contacts.ts", "src/content/index.ts", "src/content/cv.ts", "src/lib/site.ts", "src/lib/media.ts", "src/lib/locale.ts", "src/styles/globals.css",
];
known.forEach((k) => keep.add(k));
let removed = 0;
if (existsSync("src")) {
  for (const f of walk("src")) {
    const rel = relative(".", f).split("\\").join("/");
    if (!keep.has(rel)) { rmSync(f); removed++; console.log("removed", rel); }
  }
}
console.log(removed ? `Done: ${removed} old file(s) removed.` : "Nothing old found.");

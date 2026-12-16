// Sanity-checks the static export in ./out. Exits non-zero on failure.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const read = (p) => (existsSync(join(out, p)) ? readFileSync(join(out, p), "utf8") : null);

check(existsSync(out), "out/ does not exist — run the export build first");
const root = read("index.html");
check(root !== null && /http-equiv="refresh"/i.test(root), "index.html: no meta refresh");

for (const [file, lang, dir] of [["en/index.html", "en", "ltr"], ["fa/index.html", "fa", "rtl"]]) {
  const html = read(file);
  if (html === null) { failures.push(`missing ${file}`); continue; }
  check(new RegExp(`<html[^>]*lang="${lang}"`).test(html), `${file}: html lang != ${lang}`);
  check(new RegExp(`<html[^>]*dir="${dir}"`).test(html), `${file}: html dir != ${dir}`);
  check(/rel="canonical"/.test(html), `${file}: missing canonical`);
  check(/hreflang="/i.test(html), `${file}: missing hreflang`);
  check(/<h1/.test(html), `${file}: missing h1`);
}
for (const f of ["en/projects/kalamechin/index.html", "fa/projects/mythicany/index.html", "en/about/index.html", "en/cv/index.html", "fa/cv/index.html", "fa/projects/index.html", "en/loves/indie-games/index.html", "404.html", "sitemap.xml", "robots.txt"]) check(existsSync(join(out, f)), `missing ${f}`);
const sm = read("sitemap.xml");
if (sm) check(sm.includes("/en/") && sm.includes("/fa/"), "sitemap lacks both locales");

if (failures.length) { console.error("Export verification FAILED:\n - " + failures.join("\n - ")); process.exit(1); }
console.log("Export verification passed.");

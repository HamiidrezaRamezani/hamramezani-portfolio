// Sanity-checks the static export in ./out. Exits non-zero on the first failed assertion group.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const read = (p) => (existsSync(join(out, p)) ? readFileSync(join(out, p), "utf8") : null);

check(existsSync(out), "out/ does not exist — run the export build first");

const pages = {
  "index.html": { redirect: true },
  "en/index.html": { lang: "en", dir: "ltr" },
  "fa/index.html": { lang: "fa", dir: "rtl" },
  "en/work/index.html": { lang: "en", dir: "ltr" },
  "fa/work/index.html": { lang: "fa", dir: "rtl" },
  "en/work/kalamechin/index.html": { lang: "en", dir: "ltr" },
  "fa/work/mythicany/index.html": { lang: "fa", dir: "rtl" },
  "en/resume/index.html": { lang: "en", dir: "ltr" },
  "fa/resume/index.html": { lang: "fa", dir: "rtl" },
  "en/contact/index.html": { lang: "en", dir: "ltr" },
  "fa/contact/index.html": { lang: "fa", dir: "rtl" },
};
for (const [file, exp] of Object.entries(pages)) {
  const html = read(file);
  if (html === null) { failures.push(`missing ${file}`); continue; }
  if (exp.redirect) { check(/http-equiv="refresh"/i.test(html), `${file}: no meta refresh to default locale`); continue; }
  check(new RegExp(`<html[^>]*lang="${exp.lang}"`).test(html), `${file}: html lang != ${exp.lang}`);
  check(new RegExp(`<html[^>]*dir="${exp.dir}"`).test(html), `${file}: html dir != ${exp.dir}`);
  check(/rel="canonical"/.test(html), `${file}: missing canonical`);
  check(/hreflang="/i.test(html), `${file}: missing hreflang alternates`);
}

for (const f of ["404.html", "sitemap.xml", "robots.txt"]) {
  check(existsSync(join(out, f)), `missing ${f}`);
}
const sm = read("sitemap.xml");
if (sm) check(sm.includes("/en/") && sm.includes("/fa/"), "sitemap lacks both locales");

if (failures.length) {
  console.error("Export verification FAILED:\n - " + failures.join("\n - "));
  process.exit(1);
}
console.log("Export verification passed.");

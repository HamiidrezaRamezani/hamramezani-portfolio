import { BASE_PATH, IS_EXPORT } from "@/lib/site";

/**
 * "/" has no content of its own. Static hosting cannot do server redirects, so this page:
 *  1. runs a tiny inline script that sends Persian-language browsers to /fa and everyone else to /en,
 *  2. falls back to a meta refresh to /en after 1s (no-JS), and
 *  3. shows plain links to both languages.
 * On a server/CDN with real redirect rules, point "/" there instead (see docs/DEPLOYMENT.md).
 */
export default function RootRedirect() {
  const slash = IS_EXPORT ? "/" : "";
  const en = `${BASE_PATH}/en${slash}`;
  const fa = `${BASE_PATH}/fa${slash}`;
  const script = `(function(){try{var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";location.replace(/^fa/i.test(l)?${JSON.stringify(fa)}:${JSON.stringify(en)})}catch(e){}})()`;
  return (
    <main className="grid min-h-screen place-items-center p-8 text-center">
      <meta httpEquiv="refresh" content={`1;url=${en}`} />
      <link rel="canonical" href={en} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div>
        <p className="font-display text-4xl">Ham Ramezani</p>
        <p className="mt-6 flex items-center justify-center gap-6 text-lg">
          <a lang="en" hrefLang="en" href={en} className="underline underline-offset-8">English</a>
          <a lang="fa" hrefLang="fa" href={fa} className="underline underline-offset-8">فارسی</a>
        </p>
      </div>
    </main>
  );
}

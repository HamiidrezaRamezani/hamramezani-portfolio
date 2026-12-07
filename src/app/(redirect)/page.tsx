import { BASE_PATH, IS_EXPORT } from "@/lib/site";

/**
 * "/" has no content. A tiny inline script sends Persian-language browsers to /fa and everyone else to /en;
 * no-JS visitors get a 1s meta refresh to /en plus plain links.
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
        <p className="text-4xl font-extrabold">Ham Ramezani</p>
        <p className="mt-6 flex items-center justify-center gap-3">
          <a lang="en" hrefLang="en" href={en} className="chip">English</a>
          <a lang="fa" hrefLang="fa" href={fa} className="chip">فارسی</a>
        </p>
      </div>
    </main>
  );
}

import type { ContentBlock } from "../../types";

/**
 * Conservative HTML clean-up for CMS output. WordPress content comes from trusted editors, so this is
 * defence-in-depth, not a full sanitizer. If untrusted authors can publish, swap this for `sanitize-html`/DOMPurify.
 */
export function cleanHtml(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form|link|meta)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|link|meta)\b[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&nbsp;": " ", "&hellip;": "…" };

export function decodeText(s: string): string {
  return s.replace(/<[^>]+>/g, "").replace(/&[#\w]+;/g, (m) => ENTITIES[m] ?? m).trim();
}

/** Splits rendered HTML on <h2>/<h3> so the article page can build a table of contents. */
export function htmlToBlocks(html: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  const re = /<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const before = cleanHtml(html.slice(last, m.index)).trim();
    if (before) blocks.push({ type: "html", html: before });
    blocks.push({ type: "heading", level: m[1] === "2" ? 2 : 3, text: decodeText(m[2] ?? "") });
    last = m.index + m[0].length;
  }
  const tail = cleanHtml(html.slice(last)).trim();
  if (tail) blocks.push({ type: "html", html: tail });
  return blocks;
}

import type { Locale } from "@/lib/site";

/**
 * ✏️  ALL THE WORDS ON THE SITE live here, in English and Persian (same shape — TypeScript checks it).
 * `draft: true` shows a small "draft" tag on a card: it means "my wording, please check/replace".
 * Only things you told me are written as facts; everything else is marked as draft or "soon".
 */
export interface Item { emoji: string; title: string; text?: string; slug?: string; body?: string[] }
export interface LinkItem extends Item { href?: string; badge?: string }
export interface Card<T> { title: string; emoji: string; draft?: boolean; intro?: string; items: T[] }

export interface Content {
  meta: { title: string; description: string };
  ui: { skip: string; draft: string; soon: string; back: string; moreSoon: string; connect: string; switchTo: string; open: string; footer: string; notFound: string; home: string };
  hero: { hi: string; name: string; tagline: string; photoAlt: string };
  who: { title: string; emoji: string; text: string };
  skills: Card<Item>;
  doing: Card<Item>;
  lately: Card<LinkItem>;
  games: Card<LinkItem>;
  products: Card<Item>;
  courses: Card<Item>;
  learning: Card<Item>;
  loves: Card<Item>;
  sport: Card<Item>;
  help: Card<Item>;
  connect: { title: string; emoji: string; text: string; labels: Record<string, string>; unset: string };
}

const en: Content = {
  meta: {
    title: "Ham Ramezani — developer, game maker, curious human",
    description: "Hi, I'm Ham: a full-stack AI developer who makes indie games, tinkers with electronics and music, and likes starting things.",
  },
  ui: { skip: "Skip to content", draft: "draft", soon: "soon", back: "Back", moreSoon: "More details are coming soon.", connect: "Say hi", switchTo: "Switch language", open: "Open", footer: "Made with care · Ham Ramezani", notFound: "This page wandered off.", home: "Back home" },
  hero: { hi: "Hi, I'm", name: "Ham", tagline: "Full-stack AI developer, indie game maker and endless tinkerer.", photoAlt: "Portrait of Ham" },
  who: {
    title: "Who am I", emoji: "👋",
    text: "I'm Ham, a full-stack AI programmer. I make indie games, play with electronics and music, train CrossFit and calisthenics, and love starting new businesses. I'm into economics too, and I'm planning a Master's in Computer Science.",
  },
  skills: {
    title: "What I know", emoji: "🧰", draft: true,
    items: [{ emoji: "🧱", title: "Full-stack development" }, { emoji: "🤖", title: "AI features" }, { emoji: "📱", title: "Kotlin & Android" }, { emoji: "🦋", title: "Flutter" }, { emoji: "⚛️", title: "React & Next.js" }, { emoji: "🗄️", title: "SQLite" }, { emoji: "🎲", title: "Game design" }, { emoji: "🔌", title: "Electronics" }],
  },
  doing: {
    title: "What I do", emoji: "🛠️", draft: true,
    items: [
      { emoji: "💻", title: "Build software", text: "Apps, websites and tools, front to back." },
      { emoji: "🎮", title: "Make games", text: "Small indie games, from idea to store." },
      { emoji: "🚀", title: "Start things", text: "Turning ideas into little businesses." },
    ],
  },
  lately: {
    title: "Lately I'm working on", emoji: "🌱",
    items: [
      { emoji: "🔤", title: "Kalamechin 2", slug: "kalamechin-2", text: "Version 2 of my Persian word-search game, with 64 categories." },
      { emoji: "🐉", title: "Mythicany", slug: "mythicany", text: "A home for myth and fantasy stories: videos, articles and a shop." },
    ],
  },
  games: {
    title: "Games I made", emoji: "🎲",
    items: [
      { emoji: "🔤", title: "Kalamechin", slug: "kalamechin", text: "A Persian word-search game for Android.", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin", badge: "Cafe Bazaar" },
    ],
  },
  products: {
    title: "My products", emoji: "🛍️", intro: "The Mythicany shop is on its way.",
    items: [
      { emoji: "📚", title: "Books", slug: "books" },
      { emoji: "🧩", title: "3D-printed gadgets", slug: "3d-gadgets" },
      { emoji: "🎁", title: "Gift packs", slug: "gift-packs" },
      { emoji: "👕", title: "T-shirts & mugs", slug: "tshirts-mugs" },
    ],
  },
  courses: { title: "My courses", emoji: "🎓", intro: "Courses are coming. Nothing to show just yet.", items: [{ emoji: "🎓", title: "Courses", text: "Coming soon." }] },
  learning: {
    title: "Learning right now", emoji: "📖",
    items: [
      { emoji: "🖥️", title: "Computer Science", slug: "computer-science", text: "Preparing for a Master's degree." },
      { emoji: "📈", title: "Economics & business", slug: "economics-business" },
    ],
  },
  loves: {
    title: "What I love", emoji: "💛",
    items: [
      { emoji: "🎮", title: "Indie games" },
      { emoji: "🔌", title: "Electronics" },
      { emoji: "🎧", title: "Music & DJing" },
      { emoji: "🥾", title: "Nature walks" },
      { emoji: "✍️", title: "Writing a book" },
      { emoji: "🧭", title: "Coaching" },
    ],
  },
  sport: {
    title: "How I move", emoji: "🏋️",
    items: [
      { emoji: "🔥", title: "CrossFit" },
      { emoji: "🤸", title: "Calisthenics" },
      { emoji: "🏆", title: "Pro-level sport", text: "A goal I'm chasing." },
    ],
  },
  help: {
    title: "How I can help you", emoji: "🤝", draft: true,
    items: [
      { emoji: "🌐", title: "Websites & apps", text: "From a simple page to a full product." },
      { emoji: "🤖", title: "AI in your work", text: "Practical automation and smart features." },
      { emoji: "💡", title: "Turning an idea real", text: "Talk it through, then build a first version." },
    ],
  },
  connect: {
    title: "Say hi", emoji: "💌", text: "Find me here. A message is always welcome.",
    unset: "soon",
    labels: { instagram: "Instagram", youtube: "YouTube", website: "Website", x: "X (Twitter)", linkedin: "LinkedIn", telegram: "Telegram", whatsapp: "WhatsApp", github: "GitHub", email: "Email" },
  },
};

const fa: Content = {
  meta: {
    title: "هام رمضانی — برنامه‌نویس، بازی‌ساز، کنجکاو",
    description: "سلام، من هام هستم؛ برنامه‌نویس فول‌استک و هوش مصنوعی که بازی مستقل می‌سازد، با الکترونیک و موسیقی کار می‌کند و عاشق شروع کردن چیزهای تازه است.",
  },
  ui: { skip: "رفتن به محتوا", draft: "پیش‌نویس", soon: "به‌زودی", back: "برگشت", moreSoon: "جزئیات بیشتر به‌زودی اضافه می‌شود.", connect: "ارتباط", switchTo: "تغییر زبان", open: "باز کن", footer: "با دقت ساخته شده · هام رمضانی", notFound: "این صفحه سرگردان شد.", home: "برگرد به خانه" },
  hero: { hi: "سلام، من", name: "هام", tagline: "برنامه‌نویس فول‌استک و هوش مصنوعی، بازی‌ساز مستقل و همیشه در حال ساختن.", photoAlt: "عکس هام" },
  who: {
    title: "من کی‌ام", emoji: "👋",
    text: "من هام هستم، برنامه‌نویس فول‌استک و هوش مصنوعی. بازی مستقل می‌سازم، با الکترونیک و موسیقی بازی می‌کنم، کراس‌فیت و کالیستنیکس تمرین می‌کنم و عاشق راه انداختن کسب‌وکار تازه‌ام. به اقتصاد هم علاقه دارم و قصد دارم ارشد کامپیوتر بخوانم.",
  },
  skills: {
    title: "چی بلدم", emoji: "🧰", draft: true,
    items: [{ emoji: "🧱", title: "توسعه فول‌استک" }, { emoji: "🤖", title: "هوش مصنوعی" }, { emoji: "📱", title: "کاتلین و اندروید" }, { emoji: "🦋", title: "فلاتر" }, { emoji: "⚛️", title: "ری‌اکت و نکست" }, { emoji: "🗄️", title: "SQLite" }, { emoji: "🎲", title: "طراحی بازی" }, { emoji: "🔌", title: "الکترونیک" }],
  },
  doing: {
    title: "چی کار می‌کنم", emoji: "🛠️", draft: true,
    items: [
      { emoji: "💻", title: "نرم‌افزار می‌سازم", text: "اپ، سایت و ابزار، از ظاهر تا پشت صحنه." },
      { emoji: "🎮", title: "بازی می‌سازم", text: "بازی‌های مستقل کوچک، از ایده تا انتشار." },
      { emoji: "🚀", title: "چیزهای تازه شروع می‌کنم", text: "ایده را به یک کسب‌وکار کوچک تبدیل می‌کنم." },
    ],
  },
  lately: {
    title: "اخیراً روی چی کار می‌کنم", emoji: "🌱",
    items: [
      { emoji: "🔤", title: "کلمه‌چین ۲", slug: "kalamechin-2", text: "نسخه‌ی دوم بازی کلمه‌یابی فارسی من، با ۶۴ دسته." },
      { emoji: "🐉", title: "ماتیکان", slug: "mythicany", text: "خانه‌ی داستان‌های اسطوره و فانتزی: ویدیو، مقاله و فروشگاه." },
    ],
  },
  games: {
    title: "چه بازی‌هایی ساختم", emoji: "🎲",
    items: [
      { emoji: "🔤", title: "کلمه‌چین", slug: "kalamechin", text: "بازی کلمه‌یابی فارسی برای اندروید.", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin", badge: "کافه‌بازار" },
    ],
  },
  products: {
    title: "محصولاتم", emoji: "🛍️", intro: "فروشگاه ماتیکان در راه است.",
    items: [
      { emoji: "📚", title: "کتاب", slug: "books" },
      { emoji: "🧩", title: "گجت‌های پرینت سه‌بعدی", slug: "3d-gadgets" },
      { emoji: "🎁", title: "پک هدیه", slug: "gift-packs" },
      { emoji: "👕", title: "تی‌شرت و ماگ", slug: "tshirts-mugs" },
    ],
  },
  courses: { title: "دوره‌های آموزشی‌ام", emoji: "🎓", intro: "دوره‌ها در راهند. فعلاً چیزی برای نمایش نیست.", items: [{ emoji: "🎓", title: "دوره‌ها", text: "به‌زودی." }] },
  learning: {
    title: "الان دارم چی یاد می‌گیرم", emoji: "📖",
    items: [
      { emoji: "🖥️", title: "علوم کامپیوتر", slug: "computer-science", text: "آماده‌شدن برای ارشد." },
      { emoji: "📈", title: "اقتصاد و کسب‌وکار", slug: "economics-business" },
    ],
  },
  loves: {
    title: "به چی علاقه دارم", emoji: "💛",
    items: [
      { emoji: "🎮", title: "بازی مستقل" },
      { emoji: "🔌", title: "الکترونیک" },
      { emoji: "🎧", title: "موسیقی و دی‌جی" },
      { emoji: "🥾", title: "طبیعت‌گردی" },
      { emoji: "✍️", title: "نوشتن کتاب" },
      { emoji: "🧭", title: "کوچینگ" },
    ],
  },
  sport: {
    title: "چه ورزشی می‌کنم", emoji: "🏋️",
    items: [
      { emoji: "🔥", title: "کراس‌فیت" },
      { emoji: "🤸", title: "کالیستنیکس" },
      { emoji: "🏆", title: "ورزش حرفه‌ای", text: "هدفی که دنبالش هستم." },
    ],
  },
  help: {
    title: "چطور می‌تونم کمکت کنم", emoji: "🤝", draft: true,
    items: [
      { emoji: "🌐", title: "سایت و اپ", text: "از یک صفحه‌ی ساده تا یک محصول کامل." },
      { emoji: "🤖", title: "هوش مصنوعی در کارت", text: "اتوماسیون کاربردی و قابلیت‌های هوشمند." },
      { emoji: "💡", title: "واقعی کردن یک ایده", text: "با هم حرف می‌زنیم، بعد نسخه‌ی اول را می‌سازم." },
    ],
  },
  connect: {
    title: "یه سلام بده", emoji: "💌", text: "من را این‌جاها پیدا کن. پیام شما همیشه خوش‌آمد است.",
    unset: "به‌زودی",
    labels: { instagram: "اینستاگرام", youtube: "یوتیوب", website: "وب‌سایت", x: "ایکس (توییتر)", linkedin: "لینکدین", telegram: "تلگرام", whatsapp: "واتس‌اپ", github: "گیت‌هاب", email: "ایمیل" },
  },
};

export const CONTENT: Record<Locale, Content> = { en, fa };

/** Every card item (except the "who am I" text) gets its own page; these are the card keys that hold items. */
export const SECTION_KEYS = ["skills", "doing", "lately", "games", "products", "courses", "learning", "loves", "sport", "help"] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

const slugify = (t: string) => t.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Slugs are defined once (from the English titles) and shared by both languages by position, so /en/x/y and /fa/x/y match.
for (const key of SECTION_KEYS) {
  en[key].items.forEach((item: Item, i: number) => {
    item.slug ??= slugify(item.title) || `${key}-${i + 1}`;
    const twin = fa[key].items[i];
    if (twin) twin.slug = item.slug;
  });
}

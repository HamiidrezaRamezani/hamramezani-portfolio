import type { Locale } from "@/lib/site";

/**
 * ✏️  ALL THE WORDS ON THE SITE live here, in English and Persian (same shape — TypeScript checks it).
 * `draft: true` shows a small "draft" tag = "my wording, please check/replace".
 * Only things you told me are written as facts; everything else is marked draft or "soon".
 *
 * Every item with a slug gets its own page automatically (/en/<section>/<slug>). To make a page richer
 * fill any of: body, highlights, stack, links, status, kind, part.
 */
export type Status = "live" | "building" | "soon";
export type Kind = "game" | "project" | "product" | "course";
export interface Link { label: string; href: string }
export interface Item {
  emoji: string;
  title: string;
  text?: string;
  slug?: string;
  body?: string[];
  highlights?: string[];
  stack?: string[];
  links?: Link[];
  kind?: Kind;
  status?: Status;
  /** slug of the project this item belongs to (e.g. shop products → mythicany) */
  part?: string;
  badge?: string;
}
export interface Card { title: string; emoji: string; draft?: boolean; intro?: string; items: Item[] }
export interface Chapter { label: string; title: string; text: string }

export interface Content {
  meta: { title: string; description: string };
  ui: {
    skip: string; draft: string; soon: string; back: string; moreSoon: string; connect: string; switchTo: string; open: string;
    footer: string; about: string; projects: string; seeAll: string; readStory: string; partOf: string; overview: string;
    highlights: string; stack: string; details: string; gallery: string; more: string; status: string; type: string; links: string;
    next: string; allProjects: string; cv: string;
    statuses: Record<Status, string>; kinds: Record<Kind, string>;
  };
  hero: { hi: string; name: string; nickLabel: string; nick: string; tagline: string; photoAlt: string };
  about: { title: string; text: string; story: string };
  loves: Card;
  sport: Card;
  learning: Card;
  skills: Card;
  doing: Card;
  help: Card;
  projects: Card;
  story: {
    title: string; intro: string; chapters: Chapter[]; nextTitle: string; nextText: string; goesOnTitle: string; goesOnText: string; momentsTitle: string; factsTitle: string; draft: boolean;
  };
  connect: { title: string; text: string; labels: Record<string, string>; unset: string };
}

const en: Content = {
  meta: {
    title: "Hamidreza Ramezani (Ham Ramezani) — developer, game maker, curious human",
    description: "Hi, I'm Ham: a full-stack AI developer who makes indie games, tinkers with electronics and music, and likes starting things.",
  },
  ui: {
    skip: "Skip to content", draft: "draft", soon: "soon", back: "Back", moreSoon: "More details are coming soon.", connect: "Say hi", switchTo: "Switch language", open: "Open",
    footer: "Made with care · Ham Ramezani", about: "About", projects: "Projects", seeAll: "See all", readStory: "Read my story", partOf: "Part of", overview: "Overview",
    highlights: "Highlights", stack: "Built with", details: "Details", gallery: "Gallery", more: "More like this", status: "Status", type: "Type", links: "Links",
    next: "Next", allProjects: "All projects & products", cv: "CV",
    statuses: { live: "Live", building: "In the works", soon: "Coming soon" },
    kinds: { game: "Game", project: "Project", product: "Product", course: "Course" },
  },
  hero: { hi: "Hi, I'm", name: "Hamidreza Ramezani", nickLabel: "better known as", nick: "Ham Ramezani", tagline: "Full-stack AI developer, indie game maker and endless tinkerer.", photoAlt: "Portrait of Hamidreza (Ham) Ramezani" },
  about: {
    title: "About me",
    text: "I'm Ham, a full-stack AI programmer. I make indie games, play with electronics and music, train CrossFit and calisthenics, and love starting new businesses. I'm into economics too, and I'm planning a Master's in Computer Science.",
    story: "The path so far — and where it's going.",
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
  learning: {
    title: "Learning right now", emoji: "📖",
    items: [
      { emoji: "🖥️", title: "Computer Science", text: "Preparing for a Master's degree." },
      { emoji: "📈", title: "Economics & business" },
    ],
  },
  skills: {
    title: "What I know", emoji: "🧰", draft: true,
    items: [
      { emoji: "🧱", title: "Full-stack development" }, { emoji: "🤖", title: "AI features" }, { emoji: "📱", title: "Kotlin & Android" }, { emoji: "🦋", title: "Flutter" },
      { emoji: "⚛️", title: "React & Next.js" }, { emoji: "🗄️", title: "SQLite" }, { emoji: "🎲", title: "Game design" }, { emoji: "🔌", title: "Electronics" },
    ],
  },
  doing: {
    title: "What I do", emoji: "🛠️", draft: true,
    items: [
      { emoji: "💻", title: "Build software", text: "Apps, websites and tools, front to back." },
      { emoji: "🎮", title: "Make games", text: "Small indie games, from idea to store." },
      { emoji: "🚀", title: "Start things", text: "Turning ideas into little businesses." },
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
  projects: {
    title: "Projects & products", emoji: "🧪",
    items: [
      {
        emoji: "🔎", title: "Kalamechin", kind: "game", status: "live", badge: "Cafe Bazaar",
        text: "A Persian word-search game for Android.",
        body: [
          "Kalamechin is a Persian word-search game for Android: find the hidden words in the grid, level after level.",
          "It is the first indie game of Raya Studio, the small studio I co-founded. I handle development, and I also built our own Kotlin content dashboard to generate levels and word matrices.",
        ],
        highlights: ["Persian word-search for Android, with hundreds of levels", "Latest update: 300+ new levels, a daily challenge and more hints", "Available on Cafe Bazaar and Myket", "Levels made with our own Kotlin content dashboard"],
        stack: ["Kotlin", "Android", "SQLite"],
        links: [{ label: "Get it on Cafe Bazaar", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin" }],
      },
      {
        emoji: "🔎", title: "Kalamechin 2", kind: "game", status: "building",
        text: "Version 2 of my word-search game, with 64 categories.",
        body: ["The next big version of Kalamechin is in preparation, with a new working title: «جستجوگر شو»."],
        highlights: [
          "64 categories grouped into themes: nature & seasons, food, home life, culture & tradition, games & sports, work & study, science & tech, adventure & fantasy",
          "Daily challenges with the Persian calendar and streaks",
          "Poem and quote fill-in-the-blank puzzles",
        ],
        stack: ["Kotlin", "Android", "SQLite"],
        part: "kalamechin",
      },
      {
        emoji: "🐉", title: "Mythicany", kind: "project", status: "building",
        text: "A home for myth and fantasy stories: videos, articles, podcasts and a shop.",
        body: [
          "Mythicany is where I tell stories of myth and fantasy worlds. I'm building it with a product designer, and it's all about clean, fast, search-friendly pages.",
          "Each mythology gets its own themed landing page, for example ancient Greece or ancient Iran.",
        ],
        highlights: ["Videos, articles and podcasts", "Persian, Arabic and English", "A themed landing page for each world", "A shop is planned"],
        stack: ["React", "WordPress", "WooCommerce"],
      },
      { emoji: "📚", title: "Books", kind: "product", status: "soon", text: "Part of the Mythicany shop.", part: "mythicany" },
      { emoji: "🧩", title: "3D-printed gadgets", kind: "product", status: "soon", text: "Gadgets and 3D assets I design and print myself.", part: "mythicany" },
      { emoji: "🎁", title: "Gift packs", kind: "product", status: "soon", text: "Birthday gift packs.", part: "mythicany" },
      { emoji: "👕", title: "T-shirts & mugs", kind: "product", status: "soon", text: "Printed T-shirts and mugs.", part: "mythicany" },
      { emoji: "🎓", title: "Courses", kind: "course", status: "soon", text: "Courses are coming. Nothing to show just yet." },
    ],
  },
  story: {
    title: "My story", draft: true,
    intro: "A short, honest look at the road so far, and the road ahead.",
    chapters: [
      { label: "01", title: "Code", text: "I build software end to end — apps, websites and tools — with AI at the centre of more and more of it." },
      { label: "02", title: "Games", text: "Games are where design, code and storytelling meet. My first published game is Kalamechin, a Persian word-search by Raya Studio, the studio I co-founded." },
      { label: "03", title: "Mythicany", text: "With a product designer, I'm building a home for myth and fantasy: videos, articles, podcasts, and soon a shop." },
      { label: "04", title: "Body & mind", text: "CrossFit and calisthenics keep me strong; economics, business, electronics and music keep me curious." },
    ],
    nextTitle: "Next: a Master's in Computer Science",
    nextText: "I'm preparing for a Master's degree in Computer Science.",
    goesOnTitle: "…and it keeps going",
    goesOnText: "More games, more products, more stories. This page will keep growing with me.",
    momentsTitle: "Moments", factsTitle: "At a glance",
  },
  connect: {
    title: "Say hi", text: "Find me here. A message is always welcome.", unset: "soon",
    labels: { instagram: "Instagram", youtube: "YouTube", website: "Website", x: "X (Twitter)", linkedin: "LinkedIn", telegram: "Telegram", whatsapp: "WhatsApp", github: "GitHub", email: "Email" },
  },
};

const fa: Content = {
  meta: {
    title: "حمیدرضا رمضانی (هام رمضانی) — برنامه‌نویس، بازی‌ساز، کنجکاو",
    description: "سلام، من هام هستم؛ برنامه‌نویس فول‌استک و هوش مصنوعی که بازی مستقل می‌سازد، با الکترونیک و موسیقی کار می‌کند و عاشق شروع کردن چیزهای تازه است.",
  },
  ui: {
    skip: "رفتن به محتوا", draft: "پیش‌نویس", soon: "به‌زودی", back: "برگشت", moreSoon: "جزئیات بیشتر به‌زودی اضافه می‌شود.", connect: "ارتباط", switchTo: "تغییر زبان", open: "باز کن",
    footer: "با دقت ساخته شده · هام رمضانی", about: "درباره من", projects: "پروژه‌ها", seeAll: "دیدن همه", readStory: "داستان من را بخوان", partOf: "بخشی از", overview: "معرفی",
    highlights: "نکته‌های مهم", stack: "ساخته‌شده با", details: "جزئیات", gallery: "گالری", more: "موارد مشابه", status: "وضعیت", type: "نوع", links: "لینک‌ها",
    next: "بعدی", allProjects: "همه‌ی پروژه‌ها و محصولات", cv: "رزومه",
    statuses: { live: "منتشر شده", building: "در حال ساخت", soon: "به‌زودی" },
    kinds: { game: "بازی", project: "پروژه", product: "محصول", course: "دوره" },
  },
  hero: { hi: "سلام، من", name: "حمیدرضا رمضانی", nickLabel: "معروف به", nick: "هام رمضانی", tagline: "برنامه‌نویس فول‌استک و هوش مصنوعی، بازی‌ساز مستقل و همیشه در حال ساختن.", photoAlt: "عکس حمیدرضا (هام) رمضانی" },
  about: {
    title: "درباره من",
    text: "من هام هستم، برنامه‌نویس فول‌استک و هوش مصنوعی. بازی مستقل می‌سازم، با الکترونیک و موسیقی بازی می‌کنم، کراس‌فیت و کالیستنیکس تمرین می‌کنم و عاشق راه انداختن کسب‌وکار تازه‌ام. به اقتصاد هم علاقه دارم و قصد دارم ارشد کامپیوتر بخوانم.",
    story: "مسیری که تا امروز آمده‌ام و جایی که می‌روم.",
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
  learning: {
    title: "الان دارم چی یاد می‌گیرم", emoji: "📖",
    items: [
      { emoji: "🖥️", title: "علوم کامپیوتر", text: "آماده‌شدن برای ارشد." },
      { emoji: "📈", title: "اقتصاد و کسب‌وکار" },
    ],
  },
  skills: {
    title: "چی بلدم", emoji: "🧰", draft: true,
    items: [
      { emoji: "🧱", title: "توسعه فول‌استک" }, { emoji: "🤖", title: "هوش مصنوعی" }, { emoji: "📱", title: "کاتلین و اندروید" }, { emoji: "🦋", title: "فلاتر" },
      { emoji: "⚛️", title: "ری‌اکت و نکست" }, { emoji: "🗄️", title: "SQLite" }, { emoji: "🎲", title: "طراحی بازی" }, { emoji: "🔌", title: "الکترونیک" },
    ],
  },
  doing: {
    title: "چی کار می‌کنم", emoji: "🛠️", draft: true,
    items: [
      { emoji: "💻", title: "نرم‌افزار می‌سازم", text: "اپ، سایت و ابزار، از ظاهر تا پشت صحنه." },
      { emoji: "🎮", title: "بازی می‌سازم", text: "بازی‌های مستقل کوچک، از ایده تا انتشار." },
      { emoji: "🚀", title: "چیزهای تازه شروع می‌کنم", text: "ایده را به یک کسب‌وکار کوچک تبدیل می‌کنم." },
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
  projects: {
    title: "پروژه‌ها و محصولات", emoji: "🧪",
    items: [
      {
        emoji: "🔎", title: "کلمه‌چین", kind: "game", status: "live", badge: "کافه‌بازار",
        text: "بازی کلمه‌یابی فارسی برای اندروید.",
        body: [
          "کلمه‌چین یک بازی کلمه‌یابی فارسی برای اندروید است: کلمه‌های پنهان را در جدول پیدا کن، مرحله به مرحله.",
          "اولین بازی مستقل رایا استودیو است، استودیوی کوچکی که هم‌بنیان‌گذارش هستم. توسعه با من است و برای ساختن مرحله‌ها و ماتریس کلمه‌ها یک داشبورد محتوای اختصاصی با کاتلین هم نوشته‌ام.",
        ],
        highlights: ["کلمه‌یابی فارسی برای اندروید، با صدها مرحله", "آخرین آپدیت: بیش از ۳۰۰ مرحله‌ی جدید، چالش روزانه و راهنمای بیشتر", "در کافه‌بازار و مایکت", "مرحله‌ها با داشبورد محتوای کاتلینیِ خودمان ساخته می‌شوند"],
        stack: ["Kotlin", "Android", "SQLite"],
        links: [{ label: "دریافت از کافه‌بازار", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin" }],
      },
      {
        emoji: "🔎", title: "کلمه‌چین ۲", kind: "game", status: "building",
        text: "نسخه‌ی دوم بازی کلمه‌یابی من، با ۶۴ دسته.",
        body: ["نسخه‌ی بزرگ بعدی کلمه‌چین در حال آماده‌سازی است، با نام کاری تازه: «جستجوگر شو»."],
        highlights: [
          "۶۴ دسته در چند موضوع: طبیعت و فصل‌ها، غذا، زندگی خانه، فرهنگ و سنت، بازی و ورزش، کار و درس، علم و فناوری، ماجراجویی و فانتزی",
          "چالش‌های روزانه با تقویم شمسی و رشته‌ی روزهای پیاپی",
          "معماهای جای‌خالیِ شعر و جمله‌ی معروف",
        ],
        stack: ["Kotlin", "Android", "SQLite"],
        part: "kalamechin",
      },
      {
        emoji: "🐉", title: "ماتیکان", kind: "project", status: "building",
        text: "خانه‌ی داستان‌های اسطوره و فانتزی: ویدیو، مقاله، پادکست و فروشگاه.",
        body: [
          "ماتیکان جایی است که داستان‌های اسطوره و دنیاهای فانتزی را تعریف می‌کنم. آن را با یک طراح محصول می‌سازم و تمرکزمان روی صفحه‌های تمیز، سریع و دوست‌دارِ سئو است.",
          "هر اسطوره صفحه‌ی فرود با تم خودش را دارد، مثلاً یونان باستان یا ایران باستان.",
        ],
        highlights: ["ویدیو، مقاله و پادکست", "فارسی، عربی و انگلیسی", "صفحه‌ی فرود با تم مخصوص هر دنیا", "فروشگاه در برنامه است"],
        stack: ["React", "WordPress", "WooCommerce"],
      },
      { emoji: "📚", title: "کتاب", kind: "product", status: "soon", text: "بخشی از فروشگاه ماتیکان.", part: "mythicany" },
      { emoji: "🧩", title: "گجت‌های پرینت سه‌بعدی", kind: "product", status: "soon", text: "گجت و مدل‌های سه‌بعدی که خودم طراحی و پرینت می‌کنم.", part: "mythicany" },
      { emoji: "🎁", title: "پک هدیه", kind: "product", status: "soon", text: "پک‌های هدیه‌ی تولد.", part: "mythicany" },
      { emoji: "👕", title: "تی‌شرت و ماگ", kind: "product", status: "soon", text: "تی‌شرت و ماگ چاپی.", part: "mythicany" },
      { emoji: "🎓", title: "دوره‌ها", kind: "course", status: "soon", text: "دوره‌ها در راهند. فعلاً چیزی برای نمایش نیست." },
    ],
  },
  story: {
    title: "داستان من", draft: true,
    intro: "نگاهی کوتاه و صادقانه به مسیری که آمده‌ام و مسیری که پیش رو دارم.",
    chapters: [
      { label: "۰۱", title: "کد", text: "نرم‌افزار را از اول تا آخر می‌سازم — اپ، سایت و ابزار — و هوش مصنوعی در بخش بیشتری از آن‌ها قلب کار است." },
      { label: "۰۲", title: "بازی", text: "بازی جایی است که طراحی، کد و قصه‌گویی به هم می‌رسند. اولین بازی منتشرشده‌ی من کلمه‌چین است، یک کلمه‌یابی فارسی از رایا استودیو، استودیویی که هم‌بنیان‌گذارش هستم." },
      { label: "۰۳", title: "ماتیکان", text: "با یک طراح محصول، خانه‌ای برای اسطوره و فانتزی می‌سازم: ویدیو، مقاله، پادکست و به‌زودی فروشگاه." },
      { label: "۰۴", title: "بدن و ذهن", text: "کراس‌فیت و کالیستنیکس من را قوی نگه می‌دارند؛ اقتصاد، کسب‌وکار، الکترونیک و موسیقی کنجکاو." },
    ],
    nextTitle: "قدم بعدی: ارشد علوم کامپیوتر",
    nextText: "دارم برای ارشد علوم کامپیوتر آماده می‌شوم.",
    goesOnTitle: "…و ادامه دارد",
    goesOnText: "بازی‌های بیشتر، محصولات بیشتر، داستان‌های بیشتر. این صفحه با من بزرگ می‌شود.",
    momentsTitle: "لحظه‌ها", factsTitle: "در یک نگاه",
  },
  connect: {
    title: "یه سلام بده", text: "من را این‌جاها پیدا کن. پیام شما همیشه خوش‌آمد است.", unset: "به‌زودی",
    labels: { instagram: "اینستاگرام", youtube: "یوتیوب", website: "وب‌سایت", x: "ایکس (توییتر)", linkedin: "لینکدین", telegram: "تلگرام", whatsapp: "واتس‌اپ", github: "گیت‌هاب", email: "ایمیل" },
  },
};

export const CONTENT: Record<Locale, Content> = { en, fa };

/** Card keys whose items get their own pages: /<locale>/<key>/<slug> */
export const SECTION_KEYS = ["skills", "doing", "help", "projects", "loves", "sport", "learning"] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

const slugify = (t: string) => t.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Slugs come from the English titles and are shared with Persian by position, so /en/x/y and /fa/x/y always match.
for (const key of SECTION_KEYS) {
  en[key].items.forEach((item, i) => {
    item.slug = slugify(item.title) || `${key}-${i + 1}`;
    const twin = fa[key].items[i];
    if (twin) twin.slug = item.slug;
  });
}
// "Kalamechin 2" → "kalamechin-2" ok; `part` already holds slugs.

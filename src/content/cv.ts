import type { Locale } from "@/lib/site";

/**
 * ✏️  THE CV — one object per language. Edit the text here, then rebuild.
 * Sources: LinkedIn, Jobinja and the PDF CV. Where they disagreed, the choice is noted next to the entry.
 * Left out on purpose (public website): phone number, street address, birth year, marital and military status.
 */
export interface CvJob { role: string; org: string; place: string; period: string; points: string[]; stack?: string }
export interface Cv {
  pdf: string;
  name: string; title: string;
  contact: { label: string; value: string; href?: string }[];
  labels: { summary: string; experience: string; products: string; skills: string; education: string; languages: string; courses: string; download: string; print: string; back: string; stack: string; updated: string };
  summary: string;
  experience: CvJob[];
  products: { name: string; text: string; href: string }[];
  skills: { group: string; items: string }[];
  education: { degree: string; school: string; period: string }[];
  languages: string[];
  courses: string[];
  updated: string;
}

const en: Cv = {
  pdf: "/cv/Hamidreza-Ramezani-CV-EN.pdf",
  name: "Hamidreza Ramezani",
  title: "Software Engineer · Flutter & Cross-Platform Development",
  contact: [
    { label: "Location", value: "Mashhad, Iran" },
    { label: "Email", value: "hamiidreza0121@gmail.com", href: "mailto:hamiidreza0121@gmail.com" },
    { label: "Website", value: "hamramezani.com", href: "https://hamramezani.com" },
    { label: "LinkedIn", value: "linkedin.com/in/hamramezani", href: "https://www.linkedin.com/in/hamramezani" },
    { label: "GitHub", value: "github.com/HamiidrezaRamezani", href: "https://github.com/HamiidrezaRamezani" },
  ],
  labels: { summary: "Summary", experience: "Experience", products: "Selected products", skills: "Skills", education: "Education", languages: "Languages", courses: "Courses", download: "Download PDF", print: "Print", back: "Back", stack: "Stack", updated: "Updated" },
  summary:
    "Software engineer with 5+ years of experience building products for Android, iOS, Web and Windows, specialising in Flutter and cross-platform development, with a solid native Android background (Kotlin, Java). Has worked on e-commerce, healthcare, e-learning, hospitality, digital signage and ERP products. Values clean, maintainable and scalable software, and is expanding toward backend engineering, infrastructure and AI. Co-founder of Raya Studio, a small studio making mobile apps and games.",
  experience: [
    {
      role: "Flutter Developer", org: "Sport 724", place: "Mashhad", period: "Dec 2025 – Present",
      points: ["Building a large modular ERP as a monorepo, so each module can ship as a web, Windows or Android app depending on the customer's needs.", "Implementing a fully offline-capable app that syncs with the server."],
      stack: "Flutter (Web, Windows, Android) · Monorepo · Offline-first",
    },
    {
      role: "Flutter Developer", org: "Nikan Pars Tech Co.", place: "Remote", period: "Jul 2025 – Present",
      points: ["IPTV hotel management: a Kotlin Launcher app for Android TV and Android Box that manages hotel smart displays.", "License-plate recognition dashboard for parking management: a cross-platform Flutter client for Windows and Web."],
      stack: "Flutter · Kotlin · Android TV",
    },
    {
      role: "Co-founder & Android Developer", org: "Raya Studio", place: "Mashhad", period: "2024 – Present",
      points: ["Co-founded a small studio building practical Android apps and mobile games; responsible for project management and native (Kotlin) and Flutter development.", "Published the word-search game Kalamechin and the Hafez Divan app."],
      stack: "Kotlin · Flutter · Android",
    },
    {
      role: "Software Developer", org: "DaneshAvaran", place: "Mashhad", period: "Aug 2023 – Sep 2025",
      points: ["Led two Flutter projects for web and Windows, including a digital signage system, with web clients and management dashboards.", "Built a single shared codebase for web and Windows, cutting development and maintenance effort; used Socket.IO and Canvas for real-time data and dynamic content.", "Built the company website with WordPress and Elementor Pro."],
      stack: "Flutter Web & Windows · Socket.IO · Canvas · WordPress",
    },
    {
      role: "Flutter Developer", org: "Vira Idea", place: "Remote", period: "May 2022 – Sep 2022",
      points: ["Built a routing and reservation app for businesses, integrating Google Maps, OpenStreetMap and Neshan SDK.", "Improved the shopping cart and reservation flows with a local database (Sqflite)."],
      stack: "Flutter · Maps · Sqflite · BLoC",
    },
    {
      role: "Flutter Developer", org: "Mylab724", place: "Mashhad", period: "May 2021 – Aug 2023",
      points: ["Built the patient and doctor apps of a urine-test start-up: real-time apps using Socket.IO.", "Worked in Agile/Scrum with Jira and managed the product from research and documentation (Notion) to publishing on Google Play, App Store, Bazaar, Myket and other stores."],
      stack: "Flutter (Android & iOS) · Socket.IO · Scrum",
    },
    {
      role: "Flutter Developer", org: "CNP Rayan", place: "Mashhad", period: "Dec 2020 – May 2021",
      points: ["Built ChapYar, a resource-management and order system for print shops, using Clean Architecture and TDD.", "Used BLoC for state management and Google Maps, OpenStreetMap and Neshan SDK for location features."],
      stack: "Flutter · Clean Architecture · BLoC · Hive",
    },
    {
      role: "Flutter Developer", org: "Armanshahr Golha", place: "Mashhad", period: "May 2020 – Nov 2020",
      points: ["Built a multi-vendor flower and plant store app with phone-number sign-in and offline use through a local database.", "Designed the UI/UX and the brand identity (logo) in Adobe XD and Illustrator; tracked work in Trello."],
      stack: "Flutter · Sqflite · REST (Dio/Http) · Adobe XD",
    },
    {
      role: "Flutter Developer Intern", org: "32 Negin Group", place: "Mashhad", period: "Sep 2018 – May 2020",
      points: ["Took part in redesigning the 32Negin app and migrating it from native Android (Java) to Flutter.", "First hands-on experience with cross-platform development, UI/UX in Adobe XD and RESTful APIs."],
      stack: "Flutter · Java · REST · Adobe XD",
    },
  ],
  products: [
    { name: "Kalamechin", text: "Persian word-search game for Android (Kotlin).", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin" },
    { name: "Hafez Divan", text: "Hafez Divan and fortune app (Flutter).", href: "https://myket.ir/app/com.hafez.org.com.hafez_project" },
    { name: "Hol-o-Hosh", text: "Routing and reservation app (Flutter).", href: "https://cafebazaar.ir/app/ir.holohosh" },
  ],
  skills: [
    { group: "Mobile & cross-platform", items: "Flutter, Dart, Flutter Web, Flutter Windows, Kotlin, Java, Jetpack Compose, Material Design" },
    { group: "Architecture", items: "Clean Architecture, SOLID, Design Patterns, MVC, MVVM, BLoC, Riverpod, Provider, GetX, Dependency Injection (get_it), Monorepo, Modular" },
    { group: "Data & networking", items: "REST APIs, Dio, Socket.IO, Sqflite, Hive, offline-first sync" },
    { group: "Web & other", items: "React, JavaScript, HTML & CSS, WordPress (Elementor Pro), UI/UX (Figma, Adobe XD)" },
    { group: "Process & tools", items: "Git, GitHub, GitLab, Jira, Notion, Trello, Scrum/Agile, unit testing, Android Studio, VS Code" },
  ],
  education: [{ degree: "B.Sc., Electronic Engineering", school: "Montazeri Technical College of Mashhad", period: "2017 – 2022" }],
  languages: ["Persian — native", "English — intermediate working proficiency"],
  courses: ["Android Development — LearnFiles.com, 7Learn.com", "Flutter Development — Roocket.ir", "Clean Architecture — ResoCoder"],
  updated: "December 2026",
};

const fa: Cv = {
  pdf: "/cv/Hamidreza-Ramezani-CV-FA.pdf",
  name: "حمیدرضا رمضانی",
  title: "مهندس نرم‌افزار · فلاتر و توسعه چندسکویی",
  contact: [
    { label: "محل سکونت", value: "مشهد، ایران" },
    { label: "ایمیل", value: "hamiidreza0121@gmail.com", href: "mailto:hamiidreza0121@gmail.com" },
    { label: "وب‌سایت", value: "hamramezani.com", href: "https://hamramezani.com" },
    { label: "لینکدین", value: "linkedin.com/in/hamramezani", href: "https://www.linkedin.com/in/hamramezani" },
    { label: "گیت‌هاب", value: "github.com/HamiidrezaRamezani", href: "https://github.com/HamiidrezaRamezani" },
  ],
  labels: { summary: "خلاصه", experience: "سوابق شغلی", products: "محصولات منتخب", skills: "مهارت‌ها", education: "تحصیلات", languages: "زبان‌ها", courses: "دوره‌ها", download: "دانلود PDF", print: "چاپ", back: "برگشت", stack: "فناوری‌ها", updated: "به‌روزرسانی" },
  summary:
    "مهندس نرم‌افزار با بیش از ۵ سال تجربه در ساخت محصول برای اندروید، iOS، وب و ویندوز، متخصص فلاتر و توسعه چندسکویی، با پایه‌ی قوی در اندروید نیتیو (کاتلین و جاوا). در حوزه‌های فروشگاهی، سلامت، آموزش الکترونیک، هتلداری، دیجیتال ساینیج و ERP کار کرده‌ام. به نرم‌افزار تمیز، قابل نگهداری و مقیاس‌پذیر اهمیت می‌دهم و مسیرم را به‌سمت بک‌اند، زیرساخت و هوش مصنوعی گسترش می‌دهم. هم‌بنیان‌گذار رایا استودیو، استودیوی کوچکی برای ساخت اپ و بازی موبایل.",
  experience: [
    {
      role: "برنامه‌نویس فلاتر", org: "اسپورت ۷۲۴", place: "مشهد", period: "دی ۱۴۰۴ – اکنون",
      points: ["پیاده‌سازی یک ERP ماژولار بزرگ با مونوریپو تا هر ماژول بسته به نیاز مشتری خروجی وب، ویندوز یا اندروید بدهد.", "پیاده‌سازی پروژه‌ی کاملاً آفلاین همراه با همگام‌سازی با سرور."],
      stack: "Flutter (Web, Windows, Android) · Monorepo · Offline-first",
    },
    {
      role: "برنامه‌نویس فلاتر", org: "نیکان پارس تک", place: "دورکاری", period: "تیر ۱۴۰۴ – اکنون",
      points: ["مدیریت هتل مبتنی بر IPTV: اپ لانچر با کاتلین برای اندروید تی‌وی و اندروید باکس جهت مدیریت نمایشگرهای هوشمند هتل.", "داشبورد تشخیص پلاک برای مدیریت پارکینگ: کلاینت چندسکویی فلاتر برای ویندوز و وب."],
      stack: "Flutter · Kotlin · Android TV",
    },
    {
      role: "هم‌بنیان‌گذار و برنامه‌نویس اندروید", org: "رایا استودیو", place: "مشهد", period: "فروردین ۱۴۰۳ – اکنون",
      points: ["راه‌اندازی استودیویی کوچک برای ساخت اپ‌های کاربردی و بازی موبایل؛ مسئول مدیریت پروژه و توسعه با فلاتر و کاتلین (نیتیو).", "انتشار بازی کلمه‌چین و برنامه‌ی دیوان حافظ."],
      stack: "Kotlin · Flutter · Android",
    },
    {
      role: "توسعه‌دهنده‌ی نرم‌افزار", org: "دانشاوران", place: "مشهد", period: "مرداد ۱۴۰۲ – شهریور ۱۴۰۴",
      points: ["رهبری دو پروژه‌ی فلاتر برای وب و ویندوز، از جمله سیستم دیجیتال ساینیج، با کلاینت وب و داشبورد مدیریتی.", "ساخت یک کدبیس مشترک برای وب و ویندوز که زمان توسعه و هزینه‌ی نگهداری را کم کرد؛ استفاده از Socket.IO و Canvas برای داده‌ی لحظه‌ای و محتوای پویا.", "ساخت وب‌سایت شرکت با وردپرس و المنتور پرو."],
      stack: "Flutter Web & Windows · Socket.IO · Canvas · WordPress",
    },
    {
      role: "برنامه‌نویس فلاتر", org: "ویرا آیدیا", place: "دورکاری", period: "اردیبهشت ۱۴۰۱ – شهریور ۱۴۰۱",
      points: ["ساخت اپ مسیریابی و رزرو برای کسب‌وکارها با یکپارچه‌سازی Google Maps، OpenStreetMap و Neshan SDK.", "بهبود فرایند سبد خرید و رزرو با پایگاه داده‌ی محلی (Sqflite)."],
      stack: "Flutter · Maps · Sqflite · BLoC",
    },
    {
      role: "برنامه‌نویس فلاتر", org: "مای‌لب ۷۲۴", place: "مشهد", period: "اردیبهشت ۱۴۰۰ – مرداد ۱۴۰۲",
      points: ["ساخت اپ‌های کاربر و پزشک برای یک استارتاپ آزمایش ادرار: اپ‌های لحظه‌ای با Socket.IO.", "کار با اسکرام و Jira و مدیریت محصول از تحقیق و مستندسازی (Notion) تا انتشار در گوگل‌پلی، اپ‌استور، بازار، مایکت و فروشگاه‌های دیگر."],
      stack: "Flutter (Android & iOS) · Socket.IO · Scrum",
    },
    {
      role: "برنامه‌نویس فلاتر", org: "سی‌ان‌پی رایان", place: "مشهد", period: "دی ۱۳۹۹ – خرداد ۱۴۰۰",
      points: ["ساخت «چاپ‌یار»، سیستم مدیریت منابع و سفارش برای چاپخانه‌ها، با Clean Architecture و TDD.", "استفاده از BLoC برای مدیریت وضعیت و Google Maps، OpenStreetMap و Neshan SDK برای قابلیت‌های مکانی."],
      stack: "Flutter · Clean Architecture · BLoC · Hive",
    },
    {
      role: "برنامه‌نویس فلاتر", org: "آرمان‌شهر گلها", place: "مشهد", period: "خرداد ۱۳۹۹ – آذر ۱۳۹۹",
      points: ["ساخت اپ فروشگاه چندفروشنده‌ی گل و گیاه با ورود با شماره‌ی تلفن و استفاده‌ی آفلاین از طریق پایگاه داده‌ی محلی.", "طراحی رابط و تجربه‌ی کاربری و هویت بصری (لوگو) با Adobe XD و Illustrator؛ مدیریت کار با Trello."],
      stack: "Flutter · Sqflite · REST (Dio/Http) · Adobe XD",
    },
    {
      role: "کارآموز برنامه‌نویس فلاتر", org: "گروه ۳۲ نگین", place: "مشهد", period: "مهر ۱۳۹۷ – خرداد ۱۳۹۹",
      points: ["مشارکت در بازطراحی اپ ۳۲ نگین و مهاجرت آن از اندروید نیتیو (جاوا) به فلاتر.", "نخستین تجربه‌ی توسعه‌ی چندسکویی، طراحی UI/UX با Adobe XD و کار با RESTful API."],
      stack: "Flutter · Java · REST · Adobe XD",
    },
  ],
  products: [
    { name: "کلمه‌چین", text: "بازی کلمه‌یابی فارسی برای اندروید (کاتلین).", href: "https://cafebazaar.ir/app/com.rayastudio.kalamechin" },
    { name: "دیوان حافظ", text: "برنامه‌ی دیوان و فال حافظ (فلاتر).", href: "https://myket.ir/app/com.hafez.org.com.hafez_project" },
    { name: "حول و حوش", text: "اپ مسیریابی و رزرو (فلاتر).", href: "https://cafebazaar.ir/app/ir.holohosh" },
  ],
  skills: [
    { group: "موبایل و چندسکویی", items: "Flutter، Dart، Flutter Web، Flutter Windows، Kotlin، Java، Jetpack Compose، Material Design" },
    { group: "معماری", items: "Clean Architecture، SOLID، Design Patterns، MVC، MVVM، BLoC، Riverpod، Provider، GetX، Dependency Injection (get_it)، Monorepo، Modular" },
    { group: "داده و شبکه", items: "REST API، Dio، Socket.IO، Sqflite، Hive، همگام‌سازی آفلاین" },
    { group: "وب و موارد دیگر", items: "React، JavaScript، HTML و CSS، وردپرس (Elementor Pro)، UI/UX (Figma، Adobe XD)" },
    { group: "فرایند و ابزار", items: "Git، GitHub، GitLab، Jira، Notion، Trello، اسکرام و اجایل، تست واحد، Android Studio، VS Code" },
  ],
  education: [{ degree: "کارشناسی مهندسی الکترونیک", school: "دانشکده‌ی فنی منتظری مشهد", period: "۱۳۹۶ – ۱۴۰۱" }],
  languages: ["فارسی — زبان مادری", "انگلیسی — متوسط (کاری)"],
  courses: ["توسعه‌ی اندروید — LearnFiles.com و 7Learn.com", "توسعه‌ی فلاتر — Roocket.ir", "Clean Architecture — ResoCoder"],
  updated: "آذر ۱۴۰۵",
};

export const CV: Record<Locale, Cv> = { en, fa };

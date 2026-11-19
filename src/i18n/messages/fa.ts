import type { Messages } from "./en";

export const fa: Messages = {
  nav: {
    about: "درباره‌ی من", approach: "نگاه من", services: "خدمات", work: "نمونه‌کارها", interests: "علاقه‌ها", resume: "رزومه", contact: "ارتباط",
    menu: "منو", closeMenu: "بستن منو", primary: "ناوبری اصلی", skip: "پرش به محتوا", sections: "بخش‌های صفحه",
  },
  a11y: { breadcrumb: "مسیر صفحه", external: "در تب جدید باز می‌شود", language: "زبان", scrollProgress: "پیشرفت مطالعه" },
  common: {
    sample: "پیش‌نویس", sampleTitle: "متن پیش‌نویس — بازبینی کنید و با متن خودتان عوض کنید، سپس علامت را بردارید",
    photo: "عکس", back: "بازگشت", home: "بازگشت به خانه", loading: "در حال بارگذاری…",
  },
  lang: { switchTo: "تغییر زبان" },
  hero: {
    scroll: "اسکرول", ctaWork: "نمونه‌کارها", ctaContact: "ارتباط با من", rolesLabel: "کارم", portraitAlt: "تصویر هام رمضانی",
    photoHint: "عکس شما اینجا قرار می‌گیرد", marquee: ["فول‌استک", "هوش مصنوعی", "بازی مستقل", "الکترونیک", "موسیقی", "کراس‌فیت", "کالیستنیکس", "کسب‌وکار و اقتصاد"],
  },
  about: { photosLabel: "عکس‌ها" },
  approach: { stepOf: "مرحله‌ی {n} از {total}" },
  services: { cta: "شروع گفت‌وگو" },
  work: {
    title: "نمونه‌کارها", lead: "پروژه‌های منتخب — محصولات و کارهای خلاقه‌ی خودم، به‌همراه نمونه‌هایی از کارهای حرفه‌ای و پروژه‌های مشتری.",
    personalTitle: "پروژه‌های شخصی", workTitle: "نمونه‌کارهای حرفه‌ای", allProjects: "همه‌ی پروژه‌ها", viewProject: "دیدن پروژه", viewAll: "همه‌ی پروژه‌ها و جزئیات",
    caseStudy: "جزئیات پروژه", backToWork: "همه‌ی پروژه‌ها", moreProjects: "پروژه‌های بیشتر",
    status: { live: "منتشرشده", "in-progress": "در حال ساخت", concept: "ایده" },
    meta: { type: "نوع", status: "وضعیت", year: "سال", role: "نقش", stack: "ساخته‌شده با", links: "لینک‌ها" },
    highlights: "نکات برجسته", gallery: "تصاویر", galleryHint: "اسکرین‌شات‌ها را در /public/images با نام {slug}-1.jpg، {slug}-2.jpg … بگذارید",
    emptyTitle: "هنوز چیزی نیست", emptyText: "پروژه‌ها پس از افزوده شدن اینجا نمایش داده می‌شوند.",
  },
  resume: {
    pageTitle: "رزومه و CV", fullCv: "باز کردن رزومه‌ی کامل", download: "دانلود CV (PDF)", print: "چاپ / ذخیره به‌صورت PDF",
    summary: "خلاصه", experience: "سوابق کاری", education: "تحصیلات", skills: "مهارت‌ها", projects: "پروژه‌ها", goals: "قدم‌های بعدی", contactLine: "ارتباط",
    downloadMissing: "فایل PDF رزومه هنوز اضافه نشده — فایل cv.pdf را در /public بگذارید.",
  },
  contact: {
    pageTitle: "ارتباط با من", channels: "من را اینجا پیدا کنید", formTitle: "ارسال پیام", topicsTitle: "از این موضوع‌ها خوشحال می‌شوم صحبت کنم", notAdded: "هنوز اضافه نشده", emailLabel: "ایمیل",
    form: {
      title: "ارسال پیام", name: "نام", email: "ایمیل", subject: "موضوع", message: "پیام", submit: "ارسال پیام", sending: "در حال ارسال…",
      required: "الزامی", honeypot: "این فیلد را خالی بگذارید",
    },
    errors: {
      name: "لطفاً نام خود را وارد کنید.", email: "لطفاً یک ایمیل معتبر وارد کنید.", subject: "لطفاً یک موضوع کوتاه بنویسید.",
      message: "لطفاً پیامی با دست‌کم ۱۰ نویسه بنویسید.", summary: "لطفاً فیلدهای مشخص‌شده را اصلاح کنید.",
      send: "پیام ارسال نشد. لطفاً دوباره تلاش کنید یا مستقیم ایمیل بزنید.",
    },
    status: {
      successTitle: "پیام ارسال شد", successText: "سپاس — پیام شما تحویل داده شد.",
      mailtoTitle: "برنامه‌ی ایمیل شما باید باز شود", mailtoText: "یک ایمیل از پیش‌پرشده آماده شد. اگر چیزی باز نشد، آدرس زیر را کپی کنید.",
      notConfiguredTitle: "این فرم هنوز متصل نیست",
      notConfiguredText: "پیام شما بررسی شد ولی ارسال نشد: روی این سایت سرویس ایمیلی تنظیم نشده و هیچ چیزی منتقل نشد. لطفاً از یکی از کانال‌های بالا استفاده کنید.",
      sendAnother: "نوشتن پیام دیگر",
    },
  },
  footer: { tagline: "توسعه‌دهنده‌ی فول‌استک و هوش مصنوعی، سازنده‌ی بازی مستقل.", explore: "بخش‌ها", connect: "ارتباط", rights: "© {year} هام رمضانی", backToTop: "بازگشت به بالا" },
  notFound: { title: "این صفحه سرگردان شد.", text: "صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است.", home: "بازگشت به خانه", code: "۴۰۴" },
  error: { title: "مشکلی پیش آمد", text: "خطای غیرمنتظره‌ای رخ داد. می‌توانید دوباره تلاش کنید.", retry: "تلاش دوباره" },
  meta: { titleSuffix: "هام رمضانی" },
};

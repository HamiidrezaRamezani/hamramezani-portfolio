import type { LocaleDataset } from "./dataset";

/**
 * English content. Facts about you come only from what you told me; everything else is draft wording and is
 * flagged `sample: true` (shown with a small "Draft" marker) until you review it and remove the flag.
 */
export const en: LocaleDataset = {
  settings: {
    siteName: "Ham Ramezani",
    tagline: "Full-stack & AI developer · indie game maker",
    description:
      "Ham Ramezani — full-stack developer working with AI. Indie games, products and businesses; interested in electronics, music, CrossFit and economics.",
    socialLabels: { linkedin: "LinkedIn", youtube: "YouTube", instagram: "Instagram", whatsapp: "WhatsApp", telegram: "Telegram", github: "GitHub" },
  },

  profile: {
    hero: {
      eyebrow: "Portfolio",
      line1: "I build software,",
      line2: "games and businesses.",
      intro:
        "Full-stack developer working with AI. I design and develop indie games, tinker with electronics and music, and like starting businesses of my own.",
      roles: ["Full-stack AI developer", "Indie game designer & developer", "Business builder"],
    },

    about: {
      eyebrow: "About me",
      title: "A developer who likes making things that are actually used.",
      paragraphs: [
        "I’m a full-stack developer who works with AI. What I build sits somewhere between software, games and small businesses.",
        "Outside of code I’m drawn to indie game design and development, electronics and music. I train CrossFit and calisthenics, I’m interested in economics and business, and I start businesses of my own.",
        "Next, I’m planning to study for a Master’s in Computer Science.",
      ],
      facts: [
        { label: "Focus", value: "Full-stack development & AI" },
        { label: "Building", value: "Games, products, small businesses" },
        { label: "Interests", value: "Indie games, electronics, music" },
        { label: "Training", value: "CrossFit & calisthenics" },
        { label: "Next", value: "Master’s in Computer Science (planned)" },
      ],
    },

    approach: {
      eyebrow: "How I think",
      title: "My approach to solving problems",
      lead: "Good solutions usually start with a better question. This is the loop I try to follow.",
      steps: [
        { icon: "search", title: "Understand the real problem", text: "Talk to the people involved, find what actually hurts, and write the problem down in plain words before touching any code." },
        { icon: "scissors", title: "Simplify", text: "Cut the scope to the smallest thing that proves the idea works. Fewer moving parts means faster learning and fewer surprises." },
        { icon: "rocket", title: "Build it and test it on reality", text: "Ship a working version early, measure it, and let real use — not guesses — decide what comes next." },
        { icon: "repeat", title: "Automate and keep improving", text: "Remove repetitive work, use AI where it genuinely helps, and keep iterating until the result earns its place." },
      ],
      sample: true,
    },

    services: {
      eyebrow: "Work with me",
      title: "How I can help your business",
      lead: "Practical help for small and growing businesses — from the first idea to something your customers can use.",
      items: [
        { icon: "layers", title: "Web apps & internal tools", text: "Full-stack applications, dashboards and admin panels built around how your team really works." },
        { icon: "bot", title: "AI features & automation", text: "Assistants, document processing and workflow automation that save real hours every week." },
        { icon: "flask-conical", title: "MVPs & prototypes", text: "A fast, testable first version of your idea, so you learn before you overspend." },
        { icon: "gamepad-2", title: "Games & mobile apps", text: "Android apps and games — from design and gameplay through to release." },
        { icon: "lightbulb", title: "From business goal to buildable plan", text: "Turning a fuzzy goal into a clear scope, a sensible order of work and an honest estimate." },
      ],
      closing: "Have a problem in mind? Tell me about it and we’ll see whether I’m the right fit.",
      sample: true,
    },

    skills: {
      eyebrow: "Toolbox",
      title: "What I work with",
      groups: [
        { title: "Software", items: ["Full-stack web", "Android (Kotlin)", "APIs & databases", "Internal tooling"] },
        { title: "AI", items: ["LLM-powered features", "Workflow automation", "Prompt & pipeline design"] },
        { title: "Games", items: ["Game design", "Indie game development", "Level & content tooling"] },
        { title: "Making", items: ["Electronics", "Music"] },
      ],
      sample: true,
    },

    interests: {
      eyebrow: "Beyond code",
      title: "What pulls me in",
      lead: "The things that shape how I think, build and stay sharp.",
      items: [
        { icon: "gamepad-2", title: "Indie game design & development", text: "I make games — designing the mechanics, building them and getting them into players’ hands." },
        { icon: "cpu", title: "Electronics", text: "A pull toward how circuits and hardware work, and toward making things physical." },
        { icon: "music", title: "Music", text: "A creative interest that runs alongside code and games." },
        { icon: "dumbbell", title: "CrossFit & calisthenics", text: "I train regularly — it keeps me strong, focused and consistent." },
        { icon: "trending-up", title: "Business & economics", text: "I’m fascinated by how businesses and economies work, and I start businesses of my own." },
        { icon: "graduation-cap", title: "Computer science, further", text: "I’m planning to study for a Master’s in Computer Science." },
      ],
    },

    resume: {
      eyebrow: "Résumé",
      title: "Résumé & CV",
      lead: "A short overview. Replace the placeholder entries with your real history.",
      summary:
        "Full-stack developer working with AI, with hands-on experience designing, building and publishing an Android game (Kalamechin) and creating fantasy & mythology videos under the Mythicany name.",
      experience: [
        { period: "20XX — Present", title: "Your role title", org: "Company or client", text: "Describe what you built, the tools you used and the result.", sample: true },
        { period: "20XX — 20XX", title: "Previous role", org: "Company or client", text: "One or two lines about your responsibility and impact.", sample: true },
      ],
      education: [
        { period: "Planned", title: "Master’s in Computer Science", text: "Preparing to enter a Master’s programme." },
        { period: "20XX — 20XX", title: "Your degree", org: "University", text: "Field of study, thesis or highlights.", sample: true },
      ],
      goals: ["Study for a Master’s in Computer Science", "Keep building and releasing indie games", "Start and grow businesses"],
      sample: true,
    },

    contact: {
      eyebrow: "Contact",
      title: "Let’s connect.",
      lead: "Have a project, an idea, or just want to say hi? Pick whichever channel suits you best.",
      topics: ["Full-stack & AI projects", "Game development and collaboration", "A business idea to start or grow", "Mythicany — fantasy & mythology content"],
    },
  },

  projects: [
    {
      locale: "en",
      slug: "kalamechin",
      translationKey: "kalamechin",
      title: "Kalamechin",
      tagline: "A Persian word-search game for Android.",
      summary: "A Persian word-search puzzle game, built in Kotlin and published on Cafe Bazaar.",
      group: "personal",
      kind: "Android game",
      status: "live",
      stack: ["Kotlin", "Android", "SQLite"],
      highlights: [
        "Persian word-search gameplay with themed categories",
        "Published on Cafe Bazaar",
        "A custom dashboard I built to generate and manage game levels",
        "Version 2 is in preparation",
      ],
      links: [{ label: "Open on Cafe Bazaar", url: "https://cafebazaar.ir/app/com.rayastudio.kalamechin" }],
      body: [
        { type: "heading", level: 2, text: "About the game" },
        { type: "paragraph", text: "Kalamechin is a Persian word-search puzzle game for Android. Players find hidden words in letter grids across themed categories." },
        { type: "heading", level: 2, text: "What I built" },
        { type: "paragraph", text: "The Android app is written in Kotlin. I also built a Kotlin content dashboard to generate level matrices and manage the word content that ships with the game." },
        { type: "heading", level: 2, text: "What’s next" },
        { type: "paragraph", text: "Version 2 is in preparation, with a wider set of categories and new ways to play." },
      ],
      cover: { alt: "Kalamechin — Persian word-search game", artSeed: 5 },
      gallery: [{ alt: "Kalamechin screenshot", artSeed: 9 }],
      featured: true,
    },
    {
      locale: "en",
      slug: "mythicany",
      translationKey: "mythicany",
      title: "Mythicany",
      tagline: "Videos from fantasy and mythological worlds.",
      summary: "A storytelling brand where I make videos about fantasy worlds and mythology.",
      group: "personal",
      kind: "Video & storytelling brand",
      status: "live",
      stack: [],
      highlights: ["Video storytelling about fantasy and mythological worlds", "A creative project that runs alongside my development work"],
      links: [],
      body: [
        { type: "heading", level: 2, text: "About Mythicany" },
        { type: "paragraph", text: "Mythicany is my creative project: I make videos that explore the worlds of fantasy and mythology and the stories that live in them." },
      ],
      cover: { alt: "Mythicany — fantasy and mythology videos", artSeed: 6 },
      gallery: [{ alt: "Mythicany artwork", artSeed: 14 }],
      featured: true,
    },
    {
      locale: "en",
      slug: "sample-web-platform",
      translationKey: "sample-web-platform",
      title: "Sample project — web platform",
      tagline: "Placeholder for a client or professional web project.",
      summary: "Replace this card with a real project: what the problem was, what you built and the result.",
      group: "work",
      kind: "Web application",
      status: "concept",
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      highlights: ["The problem you solved", "What you built", "The measurable result"],
      links: [],
      body: [
        { type: "heading", level: 2, text: "The problem" },
        { type: "paragraph", text: "Describe the situation and who it affected." },
        { type: "heading", level: 2, text: "What I did" },
        { type: "paragraph", text: "Describe your role, the approach and the technology." },
        { type: "heading", level: 2, text: "The result" },
        { type: "paragraph", text: "Describe what changed — numbers if you have them." },
      ],
      cover: { alt: "Sample web platform", artSeed: 1 },
      gallery: [],
      sample: true,
    },
    {
      locale: "en",
      slug: "sample-ai-automation",
      translationKey: "sample-ai-automation",
      title: "Sample project — AI automation",
      tagline: "Placeholder for an AI or automation project.",
      summary: "Replace this card with a real AI-powered project and the time or money it saved.",
      group: "work",
      kind: "AI automation",
      status: "concept",
      stack: ["Python", "LLM APIs"],
      highlights: ["The workflow it improved", "How AI was used", "The outcome"],
      links: [],
      body: [
        { type: "heading", level: 2, text: "The workflow" },
        { type: "paragraph", text: "Describe the repetitive process that needed automating." },
        { type: "heading", level: 2, text: "The solution" },
        { type: "paragraph", text: "Describe how you used AI and what the system does." },
      ],
      cover: { alt: "Sample AI automation", artSeed: 2 },
      gallery: [],
      sample: true,
    },
  ],
};

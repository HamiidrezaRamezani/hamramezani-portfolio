export const en = {
  nav: {
    about: "About", approach: "Approach", services: "Services", work: "Work", interests: "Interests", resume: "Résumé", contact: "Contact",
    menu: "Menu", closeMenu: "Close menu", primary: "Primary navigation", skip: "Skip to content", sections: "Page sections",
  },
  a11y: { breadcrumb: "Breadcrumb", external: "opens in a new tab", language: "Language", scrollProgress: "Reading progress" },
  common: {
    sample: "Draft", sampleTitle: "Draft wording — review and replace with your own, then remove the flag",
    photo: "Photo", back: "Back", home: "Back to home", loading: "Loading…",
  },
  lang: { switchTo: "Switch language" },
  hero: {
    scroll: "Scroll", ctaWork: "See my work", ctaContact: "Get in touch", rolesLabel: "What I do", portraitAlt: "Portrait of Ham Ramezani",
    photoHint: "Your photo goes here", marquee: ["Full-stack", "AI", "Indie games", "Electronics", "Music", "CrossFit", "Calisthenics", "Business & economics"] as string[],
  },
  about: { photosLabel: "Photos" },
  approach: { stepOf: "Step {n} of {total}" },
  services: { cta: "Start a conversation" },
  work: {
    title: "Work", lead: "Selected projects — my own products and creative work, plus samples of client and professional work.",
    personalTitle: "Personal projects", workTitle: "Work samples", allProjects: "All projects", viewProject: "View project", viewAll: "All projects & details",
    caseStudy: "Project details", backToWork: "All projects", moreProjects: "More projects",
    status: { live: "Live", "in-progress": "In progress", concept: "Concept" },
    meta: { type: "Type", status: "Status", year: "Year", role: "Role", stack: "Built with", links: "Links" },
    highlights: "Highlights", gallery: "Screens & images", galleryHint: "Add screenshots to /public/images/{slug}-1.jpg, {slug}-2.jpg …",
    emptyTitle: "Nothing here yet", emptyText: "Projects will appear here once they are added.",
  },
  resume: {
    pageTitle: "Résumé & CV", fullCv: "Open the full CV", download: "Download CV (PDF)", print: "Print / save as PDF",
    summary: "Summary", experience: "Experience", education: "Education", skills: "Skills", projects: "Projects", goals: "What’s next", contactLine: "Contact",
    downloadMissing: "PDF CV not added yet — place cv.pdf in /public.",
  },
  contact: {
    pageTitle: "Contact", channels: "Find me on", formTitle: "Send a message", topicsTitle: "I’m happy to talk about", notAdded: "not added yet", emailLabel: "Email",
    form: {
      title: "Send a message", name: "Name", email: "Email", subject: "Subject", message: "Message", submit: "Send message", sending: "Sending…",
      required: "Required", honeypot: "Leave this field empty",
    },
    errors: {
      name: "Please enter your name.", email: "Please enter a valid email address.", subject: "Please add a short subject.",
      message: "Please write a message of at least 10 characters.", summary: "Please fix the highlighted fields.",
      send: "The message could not be sent. Please try again or email directly.",
    },
    status: {
      successTitle: "Message sent", successText: "Thank you — your message was delivered.",
      mailtoTitle: "Your mail app should open", mailtoText: "A prefilled email was prepared. If nothing opened, copy the address below.",
      notConfiguredTitle: "This form isn’t connected yet",
      notConfiguredText: "Your message was validated but not sent: no mail service is configured on this site. Nothing was transmitted — please use one of the channels above.",
      sendAnother: "Write another message",
    },
  },
  footer: { tagline: "Full-stack & AI developer, indie game maker.", explore: "Sections", connect: "Connect", rights: "© {year} Ham Ramezani", backToTop: "Back to top" },
  notFound: { title: "This page wandered off.", text: "The page you’re looking for doesn’t exist or was moved.", home: "Return home", code: "404" },
  error: { title: "Something went wrong", text: "An unexpected error occurred. You can try again.", retry: "Try again" },
  meta: { titleSuffix: "Ham Ramezani" },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { -readonly [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;

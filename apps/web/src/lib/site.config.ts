/**
 * Single source of truth for site-wide identity.
 * Change the values here to rebrand — nothing else in the codebase
 * should hardcode the title, url, or author.
 */
export const siteConfig = {
  name: "Nemanja Cvetojević",
  title: "FIELD NOTES",
  tagline: "Becoming one of the top 10 frontend engineers in the world — in public.",
  description:
    "A public log of deliberate practice: frontend engineering write-ups, teardowns, and runnable examples — recorded as they happen, not polished after the fact.",
  // Placeholder — swap for the real domain once one is registered.
  url: "https://example.com",
  author: {
    name: "Nemanja Cvetojević",
    email: "nemanjacvetojevic@gmail.com",
  },
  links: {
    github: "https://github.com/Beeutifull/frontend-lab",
    // TODO: fill in once these exist.
    twitter: "",
    linkedin: "",
  },
  repoUrl: "https://github.com/Beeutifull/frontend-lab",
  nav: [
    { href: "/curriculum", label: "Curriculum" },
    { href: "/blog", label: "Writing" },
    { href: "/examples", label: "Examples" },
    { href: "/about", label: "About" },
  ],
} as const;

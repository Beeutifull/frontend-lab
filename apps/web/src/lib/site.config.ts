/**
 * Single source of truth for site-wide identity.
 * Change the values here to rebrand — nothing else in the codebase
 * should hardcode the title, url, or author.
 */
export const siteConfig = {
  name: "Nemanja Cvetojević",
  title: "FIELD NOTES",
  tagline: "Becoming a top 10 frontend engineer, in public.",
  description:
    "A public log of deliberate practice: frontend engineering write-ups, teardowns, and runnable examples — recorded as they happen, not polished after the fact.",
  // Placeholder — swap for the real domain once one is registered.
  url: "https://example.com",
  author: {
    name: "Nemanja Cvetojević",
    email: "nemanjacvetojevic@gmail.com",
  },
  links: {
    // TODO: fill in once these exist.
    github: "https://github.com/",
    twitter: "",
    linkedin: "",
  },
  // TODO: replace once the repo is pushed — used to build /examples/<slug> links.
  repoUrl: "https://github.com/REPLACE_ME/frontend-lab",
  nav: [
    { href: "/blog", label: "Writing" },
    { href: "/examples", label: "Examples" },
    { href: "/about", label: "About" },
  ],
} as const;

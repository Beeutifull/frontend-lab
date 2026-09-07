# frontend-lab

A public, dated log of deliberate practice toward becoming a genuinely
excellent frontend engineer — plus the runnable code that backs up
whatever the writing claims.

No CMS. The blog is a Next.js app reading Markdown/MDX files straight out
of the repo; the examples are plain folders with their own `package.json`.
Everything that matters is a file you can read without any of this
tooling running.

## Layout

```
apps/
  web/                  the blog (Next.js 16, App Router, Tailwind v4)
    src/content/posts/  every post, as .mdx files with frontmatter
    src/lib/            site config, content-loading, examples manifest
examples/
  _template/            copy this to start a new example
  <slug>/                one standalone, runnable example per idea
```

## Working on the site

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
```

See [`CONTENT_GUIDE.md`](./CONTENT_GUIDE.md) for how to write a new post
or add a new example.

## Design

Dark, high-contrast, editorial-terminal aesthetic — inspired by
[mega.dev](https://mega.dev): near-black surface, warm off-white text, a
single red accent used sparingly, monospace for anything structural (nav,
dates, tags, code). Tokens live in
[`apps/web/src/app/globals.css`](./apps/web/src/app/globals.css); site
identity (name, URL, nav, links) lives in
[`apps/web/src/lib/site.config.ts`](./apps/web/src/lib/site.config.ts) —
that's the one file to edit to rebrand.

## Deploying

Zero-config on [Vercel](https://vercel.com) — point it at `apps/web` as
the project root. No environment variables required for the base setup.

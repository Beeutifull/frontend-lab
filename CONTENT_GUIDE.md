# Writing a new post

1. Create `apps/web/src/content/posts/<slug>.mdx`.
2. Add frontmatter:

   ```md
   ---
   title: "Post title"
   description: "One sentence, shown on cards and in <meta description>."
   date: "YYYY-MM-DD"
   tags: ["tag-one", "tag-two"]
   draft: true
   ---
   ```

3. Write in Markdown/MDX. GitHub-flavored Markdown (tables, task lists,
   strikethrough) works. Code fences get syntax highlighting automatically;
   add `showLineNumbers` after the language for line numbers, or
   `{1,4-6}` to highlight specific lines, e.g. ` ```tsx showLineNumbers{2} `.
4. Leave `draft: true` while it's unfinished — draft posts render in
   `pnpm dev` but are excluded from the build, the RSS feed, and the
   sitemap.
5. Set `draft: false` (or remove it) and update `date` to when it's
   actually publishing.

Posts are sorted by `date`, newest first. There's no separate "publish"
step — a post goes live the moment it's merged with `draft` unset.

## Correcting a published post

Don't silently edit a claim that turned out to be wrong. Add a dated note
at the point of the correction instead — the log is only worth something
if being wrong stays visible:

```md
> **Correction, 2026-11-02:** this benchmark didn't account for JIT
> warm-up; see [the follow-up](/blog/the-follow-up) for corrected numbers.
```

# Adding a new example

1. `cp -r examples/_template examples/<slug>`
2. Fill in the example's own `README.md` and `package.json`, make sure it
   actually runs standalone.
3. Register it in `apps/web/src/lib/examples.ts`:

   ```ts
   {
     slug: "<slug>",
     title: "...",
     description: "...",
     tags: ["..."],
     status: "planned" | "in-progress" | "done",
     path: "examples/<slug>",
     postSlug: "<matching-post-slug>", // optional
   }
   ```

It's fine — encouraged, even — to register an example as `"planned"`
before any code exists, as a marker of what's being worked on next.

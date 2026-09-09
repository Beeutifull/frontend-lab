# Writing the daily curriculum

The full roadmap lives in
[`apps/web/src/lib/curriculum.ts`](./apps/web/src/lib/curriculum.ts) —
that's the single source of truth for what topic comes next; `/curriculum`
on the site is just a rendered view of that file, showing progress and
linking to whatever's already written.

It's two tracks, not one flat list:

- **Track 1 — senior** (67 days): the real hiring bar for a senior React
  role, checked against what actually gates senior loops and day-to-day
  expectations, not guessed at.
- **Track 2 — elite** (11 days): the narrower, genuinely rare depth on
  top of that. Finish track 1 first — track 2 assumes it.

Each entry's `track` field decides which list it's in; `id` is a stable
identity (1-78) that never changes, even though the day *number shown on
the site* is the entry's position within its own track — see
`trackPosition()` in `curriculum.ts` if that distinction matters for what
you're doing.

To write the next day:

1. Open `curriculum.ts`, work through track 1 in order before touching
   any track-2 entry. Within a track, find the lowest-`id` entry without
   a `postSlug` — that's the topic. Don't skip ahead or reorder on a
   whim; the sequence was chosen deliberately (fundamentals before
   frameworks, frameworks before architecture). If a topic turns out to
   be in the wrong place once you're actually writing it, move the
   *entry*, don't silently ignore the ordering.
2. Write the post normally (see "Writing a new post" below), with one
   addition in frontmatter: `curriculumId: <id>` — the entry's stable
   `id` from `curriculum.ts`, not its display position. That's what
   makes the post page show the "Track N · Day X / Y" breadcrumb back to
   the roadmap.
3. Once the post is committed, set that entry's `postSlug` in
   `curriculum.ts` to match. Both sides have to agree — the id in the
   post's frontmatter and the `postSlug` in `curriculum.ts` are the same
   link, stored twice on purpose so either file catches a mistake in the
   other.
4. A curriculum day still has to earn its place under the site's own
   rule: something runnable or independently checkable next to the
   claim, not just an explanation taken on faith. That doesn't always
   mean a full `/examples` project — day 1 uses a DevTools console
   snippet the reader runs against their own page, right in the post.
   Match the proof to the size of the claim.

Missing a day isn't a crisis; the roadmap has no dates attached to it, on
purpose. Silently reordering it to avoid a hard topic is the thing to
avoid.

Finishing both tracks is a genuinely strong, well-rounded senior
engineer's worth of knowledge. It is not, by itself, "top 10 in the
world" — that also takes years of real production ownership, a
specialization, and outside validation (code review from people better
than you, open source, shipped work under real constraints) that no
curriculum can substitute for. Say so if this ever gets referenced as
more than it is.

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
   lang: "sr"          # omit entirely for English — see "Writing in Serbian" below
   curriculumId: 5     # omit unless this post is a /curriculum day — see above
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

## Writing in Serbian

Posts don't all have to be in the same language. Set `lang: "sr"` in the
frontmatter of any post written in Serbian; leave it out for English
(that's the default — most posts won't need the field at all).

There's still no *requirement* that every post exist in both languages —
plenty will only ever be written in one. What `lang` gets you regardless:

- A small `SR` badge next to the date, on the post card and the post
  page, so readers know before they click.
- `lang="sr"` on the `<article>` element, so screen readers and browser
  translation tools handle it correctly even though the rest of the UI
  (nav, buttons) stays English.
- The right `og:locale` for link previews.

The nav, buttons, and other site chrome stay English regardless — this
isn't a full bilingual site with parallel `/sr/` routes, just posts that
are honestly tagged by the language they're actually written in.

### When a post has both a Serbian and an English version

Give the translation its own file and slug (convention: `<slug>-sr.mdx`
for a Serbian version of `<slug>.mdx`), and point it at the original
with `translationOf`:

```md
---
title: "Naslov na srpskom"
lang: "sr"
translationOf: "original-post-slug"
---
```

That one field does three things:

- Both posts show a "Read in Serbian / Read in English →" link to each
  other, next to the date.
- The translation is left out of `getAllPosts()` — so the homepage,
  `/blog`, and RSS show the topic once, not as two entries on the same
  day — but it's still a real page, and still in the sitemap.
- `curriculumId` (if the day has one) should be set on *both* files, so
  either language shows the correct curriculum breadcrumb.

Translating a post is optional, done after the fact, for whichever days
feel worth it — not a second draft owed for every single day.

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

# Examples

Runnable code that backs up claims made in the [blog](../apps/web/src/content/posts). Each subfolder is a **standalone** project — its own `package.json`, its own dependencies, its own README. Nothing here shares state with the `apps/web` site beyond being listed in [`apps/web/src/lib/examples.ts`](../apps/web/src/lib/examples.ts).

## Rules for an example

1. **It runs.** `README.md` in the example folder has exact steps (`npm install && npm run dev`, or equivalent). If it can't be run, it doesn't belong here — write a caveat in the blog post instead.
2. **It's small.** One idea per example. If it needs a paragraph to explain what it's for, that paragraph is the whole README.
3. **It's independent.** Copy-paste a starter template rather than sharing a common `node_modules` — these need to keep working years after the surrounding tooling has moved on.
4. **It's registered.** Add an entry to `examples.ts` in the web app (even with `status: "planned"` before the code exists) so it shows up on the [/examples](../apps/web/src/app/examples/page.tsx) page.

## Starting a new example

```bash
cp -r examples/_template examples/your-example-slug
cd examples/your-example-slug
# edit README.md, package.json, and the code
```

Then add it to `apps/web/src/lib/examples.ts`.

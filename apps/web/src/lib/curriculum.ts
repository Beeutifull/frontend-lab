export type CurriculumPhase = {
  id: string;
  title: string;
  description: string;
};

export type CurriculumTrack = "senior" | "elite";

export const trackInfo: Record<
  CurriculumTrack,
  { title: string; description: string }
> = {
  senior: {
    title: "Track 1 — Senior React Bar",
    description:
      "What actually gets you hired and trusted as a senior React engineer. Not exotic — just done properly, all the way through.",
  },
  elite: {
    title: "Track 2 — Top 10%",
    description:
      "The narrower, genuinely rare depth on top of the senior bar. Start this only once track 1 is solid — it assumes it.",
  },
};

export type CurriculumDay = {
  /** Stable identity, 1-78. Never reassigned, even if display order changes. */
  id: number;
  phase: string;
  track: CurriculumTrack;
  title: string;
  blurb: string;
  /** Filled in once the day's post is written. */
  postSlug?: string;
};

/**
 * The full roadmap, decided upfront rather than invented one day at a
 * time. Two tracks, not one flat list — "knows a lot of concepts" and
 * "would get hired as senior" aren't the same claim, and neither is
 * automatically "top 10%":
 *
 * - Track 1 (senior) is the real hiring bar for a senior React role.
 *   Checked against what actually gates senior loops and day-to-day
 *   expectations, not guessed at — most of the original list turned out
 *   to belong here. That itself is the finding: the gap between
 *   "average senior" and "excellent senior" is mostly execution of
 *   fundamentals, not secret knowledge.
 * - Track 2 (elite) is the much smaller set of genuinely rare depth —
 *   things most people holding a "senior" title never actually learn.
 *
 * Important honesty check: finishing both tracks makes someone a very
 * well-rounded, technically excellent senior engineer. It does not by
 * itself make anyone "top 10 in the world" — that also requires real
 * production ownership over years, a specialization, and external
 * validation (code review from people better than you, open source,
 * shipped work under real constraints) that no reading list provides.
 * See /blog/why-this-log-exists and the curriculum discussion for that
 * caveat in full.
 *
 * Not exhaustive on purpose — no mobile/React Native, WebGL, i18n
 * engineering, or design-systems tooling in depth. Gaps get added when
 * they're actually found, not guessed at now.
 */
export const phases: CurriculumPhase[] = [
  {
    id: "foundations",
    title: "Foundations: How the Web Actually Works",
    description:
      "Before any framework — what the browser does between a keystroke and a pixel.",
  },
  {
    id: "javascript",
    title: "JavaScript, Properly",
    description: "Language internals, not syntax you already know.",
  },
  {
    id: "typescript",
    title: "TypeScript as a Design Tool",
    description: "Using the type system to make bugs impossible, not just quieter.",
  },
  {
    id: "markup-css",
    title: "The DOM, Accessibility, and CSS as Engineering",
    description: "Markup and styling treated as a discipline, not an afterthought.",
  },
  {
    id: "rendering",
    title: "Rendering and Framework Internals",
    description: "What React is actually doing, using it as the lens.",
  },
  {
    id: "architecture",
    title: "State, Data, and Architecture",
    description: "The decisions that are expensive to reverse later.",
  },
  {
    id: "performance",
    title: "Performance Engineering",
    description: "Measuring first, then fixing the thing that's actually slow.",
  },
  {
    id: "testing",
    title: "Testing and Correctness",
    description: "Confidence to change code without breaking it silently.",
  },
  {
    id: "platform",
    title: "Security, Tooling, and the Platform",
    description: "What you're trusting when you ship, build, and install.",
  },
  {
    id: "systems",
    title: "Systems Thinking — the Senior Layer",
    description: "What actually separates \"knows the framework\" from senior.",
  },
];

export const curriculum: CurriculumDay[] = [
  // Foundations
  { id: 1, phase: "foundations", track: "senior", title: "What happens when you hit Enter", blurb: "DNS, TCP/TLS, HTTP, and the first byte — before a single pixel exists.", postSlug: "what-happens-when-you-hit-enter" },
  { id: 2, phase: "foundations", track: "senior", title: "The critical rendering path", blurb: "Parse, style, layout, paint, composite — and where each one costs you.", postSlug: "the-critical-rendering-path" },
  { id: 3, phase: "foundations", track: "senior", title: "The browser event loop", blurb: "Call stack, task queue, and the microtask queue — why Promises jump the line." },
  { id: 4, phase: "foundations", track: "senior", title: "The DOM is not your HTML", blurb: "Parsing quirks, and why live collections bite people who don't expect them." },
  { id: 5, phase: "foundations", track: "senior", title: "How the cascade actually resolves", blurb: "Specificity, source order, and inheritance — not just \"avoid !important\"." },
  { id: 6, phase: "foundations", track: "senior", title: "Reflow vs repaint vs composite", blurb: "What triggers each one, and why it decides whether a UI feels fast." },

  // JavaScript
  { id: 7, phase: "javascript", track: "senior", title: "Execution context and the scope chain", blurb: "What actually gets created before a single line of your function runs." },
  { id: 8, phase: "javascript", track: "senior", title: "Closures, and the classic loop trap", blurb: "What a closure actually captures, and why var-in-a-loop breaks." },
  { id: 9, phase: "javascript", track: "senior", title: "\"this\", properly", blurb: "The four binding rules, arrow functions, and exactly where it breaks." },
  { id: 10, phase: "javascript", track: "senior", title: "What class actually compiles to", blurb: "Prototypal inheritance underneath the syntax that looks like Java." },
  { id: 11, phase: "javascript", track: "senior", title: "Value vs reference semantics", blurb: "The mutation bugs that only show up three components away." },
  { id: 12, phase: "javascript", track: "senior", title: "Coercion rules", blurb: "Why == is dangerous — specifically, not just \"bad style\"." },
  { id: 13, phase: "javascript", track: "elite", title: "Iterators and generators", blurb: "What for...of is actually calling, and how to write your own." },
  { id: 14, phase: "javascript", track: "senior", title: "Promises under the hood", blurb: "Microtask timing, chaining pitfalls, and why order surprises people." },
  { id: 15, phase: "javascript", track: "elite", title: "async/await is sugar", blurb: "The state machine the compiler generates underneath it." },
  { id: 16, phase: "javascript", track: "senior", title: "Garbage collection and memory leaks", blurb: "How closures accidentally keep things alive, and how to see it happen." },
  { id: 17, phase: "javascript", track: "senior", title: "ESM vs CommonJS", blurb: "Live bindings vs copies, circular imports, and the interop pain between them." },
  { id: 18, phase: "javascript", track: "elite", title: "Proxies and Reflect", blurb: "What metaprogramming buys you, and what it costs at runtime." },

  // TypeScript
  { id: 19, phase: "typescript", track: "senior", title: "Structural typing", blurb: "Why TypeScript's model isn't Java's, and what that changes about design." },
  { id: 20, phase: "typescript", track: "elite", title: "Generics that infer", blurb: "Writing generics so callers never have to spell out a type parameter." },
  { id: 21, phase: "typescript", track: "elite", title: "Conditional types and infer", blurb: "Types that compute an answer instead of just labeling a shape." },
  { id: 22, phase: "typescript", track: "elite", title: "Mapped and template literal types", blurb: "Deriving new types from existing ones instead of hand-writing duplicates." },
  { id: 23, phase: "typescript", track: "senior", title: "Discriminated unions", blurb: "Modeling state so the invalid combinations can't be represented at all." },
  { id: 24, phase: "typescript", track: "senior", title: "unknown vs any vs never", blurb: "Using each on purpose instead of any being a universal escape hatch." },
  { id: 25, phase: "typescript", track: "elite", title: "Variance", blurb: "Why Dog[] isn't safely assignable to Animal[] in every direction." },

  // DOM / a11y / CSS
  { id: 26, phase: "markup-css", track: "senior", title: "Semantic HTML as the a11y baseline", blurb: "What you get for free before a single ARIA attribute is written." },
  { id: 27, phase: "markup-css", track: "senior", title: "ARIA: when it helps, when it hurts", blurb: "The most common ARIA usage that makes a page less accessible, not more." },
  { id: 28, phase: "markup-css", track: "senior", title: "Keyboard navigation and focus", blurb: "What most SPAs get wrong the moment you stop using a mouse." },
  { id: 29, phase: "markup-css", track: "senior", title: "The flexbox mental model", blurb: "Main axis, cross axis, and how grow/shrink/basis actually resolve together." },
  { id: 30, phase: "markup-css", track: "senior", title: "The grid mental model", blurb: "Explicit vs implicit tracks, fr units, and what subgrid actually fixes." },
  { id: 31, phase: "markup-css", track: "senior", title: "Cascade layers and container queries", blurb: "Modern CSS features that are architecture decisions, not just new syntax." },
  { id: 32, phase: "markup-css", track: "senior", title: "Fluid layout beyond media queries", blurb: "Intrinsic sizing and clamp() — responsive design without breakpoint soup." },
  { id: 33, phase: "markup-css", track: "senior", title: "CSS performance", blurb: "What's cheap (opacity/transform), what triggers layout, and why it matters." },

  // Rendering
  { id: 34, phase: "rendering", track: "senior", title: "The virtual DOM isn't \"faster\"", blurb: "What it actually buys you, since raw DOM diffing was never the bottleneck." },
  { id: 35, phase: "rendering", track: "senior", title: "Reconciliation and keys", blurb: "Why reordering a list without keys silently corrupts component state." },
  { id: 36, phase: "rendering", track: "elite", title: "Fiber", blurb: "Why React can pause, resume, and interrupt a render mid-flight." },
  { id: 37, phase: "rendering", track: "senior", title: "What a re-render actually costs", blurb: "Why it's not the villain most performance advice treats it as." },
  { id: 38, phase: "rendering", track: "senior", title: "useEffect timing and cleanup", blurb: "The dependency array as a correctness tool, not a lint rule to silence." },
  { id: 39, phase: "rendering", track: "senior", title: "Custom hooks as composition", blurb: "Writing hooks that compose behavior, not just extracted useState calls." },
  { id: 40, phase: "rendering", track: "senior", title: "What Context actually re-renders", blurb: "And the specific cases where it's the wrong tool for the job." },
  { id: 41, phase: "rendering", track: "senior", title: "Server vs Client Components", blurb: "What actually runs where, and why it changes what ships to the browser." },
  { id: 42, phase: "rendering", track: "senior", title: "Suspense and streaming", blurb: "How the loading waterfall really resolves under the boundary." },
  { id: 43, phase: "rendering", track: "senior", title: "State colocation, and its ceiling", blurb: "Why \"lift state up\" stops being good advice past a certain point." },

  // Architecture
  { id: 44, phase: "architecture", track: "senior", title: "Local vs global vs server state", blurb: "Three different problems that get solved with one reflexive tool." },
  { id: 45, phase: "architecture", track: "senior", title: "Why \"just add Redux\" is the wrong question", blurb: "What to ask before reaching for any global state library." },
  { id: 46, phase: "architecture", track: "senior", title: "Request waterfalls", blurb: "How they form in data fetching, and the patterns that avoid them." },
  { id: 47, phase: "architecture", track: "senior", title: "Client caching strategy", blurb: "Stale-while-revalidate as a deliberate design decision, not a default." },
  { id: 48, phase: "architecture", track: "senior", title: "Optimistic updates", blurb: "How to show the update immediately without lying when it fails." },
  { id: 49, phase: "architecture", track: "senior", title: "Forms at scale", blurb: "Controlled vs uncontrolled, and why validation timing is the hard part." },
  { id: 50, phase: "architecture", track: "senior", title: "Designing a component API", blurb: "Props as a contract with callers, not a dumping ground for internals." },

  // Performance
  { id: 51, phase: "performance", track: "senior", title: "Core Web Vitals", blurb: "What LCP, INP, and CLS actually measure, and what moves each one." },
  { id: 52, phase: "performance", track: "senior", title: "Reading a DevTools performance trace", blurb: "Finding the real bottleneck instead of guessing from the flame chart." },
  { id: 53, phase: "performance", track: "senior", title: "Bundle analysis", blurb: "Finding what's actually bloating the JS, and why tree-shaking sometimes fails." },
  { id: 54, phase: "performance", track: "senior", title: "Code-splitting strategy", blurb: "Splitting by route or component without just moving the waterfall." },
  { id: 55, phase: "performance", track: "senior", title: "memo, useMemo, useCallback", blurb: "When they actually help, and when they're just theater." },
  { id: 56, phase: "performance", track: "senior", title: "Virtualization", blurb: "Rendering 10,000 rows by actually rendering about 20 of them." },
  { id: 57, phase: "performance", track: "senior", title: "Image and font loading strategy", blurb: "Preload, priority hints, and preventing layout shift on arrival." },
  { id: 58, phase: "performance", track: "senior", title: "Debounce, throttle, requestAnimationFrame", blurb: "Matching expensive work to the clock it should actually run on." },

  // Testing
  { id: 59, phase: "testing", track: "senior", title: "The frontend testing pyramid", blurb: "Why it's shaped differently here than it is on the backend." },
  { id: 60, phase: "testing", track: "senior", title: "Unit-testing logic vs testing components", blurb: "Different goals, different tools — and why conflating them backfires." },
  { id: 61, phase: "testing", track: "senior", title: "Testing Library philosophy", blurb: "Testing behavior a user would see, not implementation details." },
  { id: 62, phase: "testing", track: "senior", title: "Mocking the network honestly", blurb: "Mocking without quietly lying about what a real request does." },
  { id: 63, phase: "testing", track: "senior", title: "E2E testing and flake", blurb: "What belongs at this layer, and treating flake as a design problem." },
  { id: 64, phase: "testing", track: "elite", title: "Visual regression testing", blurb: "The cases where the pixels genuinely are the spec." },

  // Platform
  { id: 65, phase: "platform", track: "senior", title: "XSS", blurb: "The real attack, and why dangerouslySetInnerHTML is one symptom of it." },
  { id: 66, phase: "platform", track: "senior", title: "CSRF, CORS, and cookies", blurb: "What each one actually defends against — they're not interchangeable." },
  { id: 67, phase: "platform", track: "senior", title: "Content Security Policy", blurb: "As a real defense layer, not a header you paste in and forget." },
  { id: 68, phase: "platform", track: "senior", title: "Supply chain risk", blurb: "What you're actually trusting every time you run npm install." },
  { id: 69, phase: "platform", track: "elite", title: "How a bundler works", blurb: "Module graphs, tree-shaking, and code splitting, from first principles." },
  { id: 70, phase: "platform", track: "senior", title: "Webpack vs Vite vs Turbopack", blurb: "What's genuinely different underneath, not just the marketing." },
  { id: 71, phase: "platform", track: "senior", title: "CI/CD for frontend", blurb: "What should block a merge, and what's just noise that trains people to ignore CI." },

  // Systems
  { id: 72, phase: "systems", track: "senior", title: "Reading unfamiliar source code", blurb: "A deliberate way in, instead of scrolling until something looks familiar." },
  { id: 73, phase: "systems", track: "senior", title: "Debugging as hypothesis-testing", blurb: "Forming a falsifiable guess before changing a single line." },
  { id: 74, phase: "systems", track: "senior", title: "Writing a design doc", blurb: "For a frontend architecture decision that's expensive to reverse." },
  { id: 75, phase: "systems", track: "senior", title: "Code review as teaching", blurb: "Using review comments to raise the bar, not just to gate a merge." },
  { id: 76, phase: "systems", track: "senior", title: "Why frontend estimates are wrong", blurb: "And specifically which direction they're wrong in, and why." },
  { id: 77, phase: "systems", track: "senior", title: "SSR vs SSG vs ISR vs CSR", blurb: "Choosing with actual tradeoffs for the product, not a framework default." },
  { id: 78, phase: "systems", track: "elite", title: "When not to reach for a framework", blurb: "Recognizing when the abstraction costs more than the problem it solves." },
];

export function curriculumProgress(track?: CurriculumTrack) {
  const days = track ? curriculum.filter((d) => d.track === track) : curriculum;
  const written = days.filter((d) => d.postSlug).length;
  return { written, total: days.length };
}

/** Phase groups for one track, in original order, skipping phases with no days in this track. */
export function curriculumByPhase(track: CurriculumTrack) {
  return phases
    .map((phase) => ({
      phase,
      days: curriculum.filter((d) => d.phase === phase.id && d.track === track),
    }))
    .filter((group) => group.days.length > 0);
}

/** 1-based position of a day within its own track, and the track's total — for "Day N / total" display. */
export function trackPosition(id: number) {
  const entry = curriculum.find((d) => d.id === id);
  if (!entry) return null;
  const trackDays = curriculum.filter((d) => d.track === entry.track);
  const position = trackDays.findIndex((d) => d.id === id) + 1;
  return { entry, position, total: trackDays.length };
}

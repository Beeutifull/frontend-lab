export type CurriculumPhase = {
  id: string;
  title: string;
  description: string;
};

export type CurriculumDay = {
  day: number;
  phase: string;
  title: string;
  blurb: string;
  /** Filled in once the day's post is written. */
  postSlug?: string;
};

/**
 * The full roadmap, decided upfront rather than invented one day at a
 * time — see /blog/becoming-a-top-10-frontend-engineer-the-plan for the
 * reasoning. It's deliberately front-loaded on fundamentals: framework
 * APIs churn, the platform underneath mostly doesn't.
 *
 * Not exhaustive on purpose — no mobile/React Native, WebGL, i18n
 * engineering, or design-systems tooling in depth. Gaps get added as
 * phase 11+ when they're actually found, not guessed at now.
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
  { day: 1, phase: "foundations", title: "What happens when you hit Enter", blurb: "DNS, TCP/TLS, HTTP, and the first byte — before a single pixel exists.", postSlug: "what-happens-when-you-hit-enter" },
  { day: 2, phase: "foundations", title: "The critical rendering path", blurb: "Parse, style, layout, paint, composite — and where each one costs you." },
  { day: 3, phase: "foundations", title: "The browser event loop", blurb: "Call stack, task queue, and the microtask queue — why Promises jump the line." },
  { day: 4, phase: "foundations", title: "The DOM is not your HTML", blurb: "Parsing quirks, and why live collections bite people who don't expect them." },
  { day: 5, phase: "foundations", title: "How the cascade actually resolves", blurb: "Specificity, source order, and inheritance — not just \"avoid !important\"." },
  { day: 6, phase: "foundations", title: "Reflow vs repaint vs composite", blurb: "What triggers each one, and why it decides whether a UI feels fast." },

  // JavaScript
  { day: 7, phase: "javascript", title: "Execution context and the scope chain", blurb: "What actually gets created before a single line of your function runs." },
  { day: 8, phase: "javascript", title: "Closures, and the classic loop trap", blurb: "What a closure actually captures, and why var-in-a-loop breaks." },
  { day: 9, phase: "javascript", title: "\"this\", properly", blurb: "The four binding rules, arrow functions, and exactly where it breaks." },
  { day: 10, phase: "javascript", title: "What class actually compiles to", blurb: "Prototypal inheritance underneath the syntax that looks like Java." },
  { day: 11, phase: "javascript", title: "Value vs reference semantics", blurb: "The mutation bugs that only show up three components away." },
  { day: 12, phase: "javascript", title: "Coercion rules", blurb: "Why == is dangerous — specifically, not just \"bad style\"." },
  { day: 13, phase: "javascript", title: "Iterators and generators", blurb: "What for...of is actually calling, and how to write your own." },
  { day: 14, phase: "javascript", title: "Promises under the hood", blurb: "Microtask timing, chaining pitfalls, and why order surprises people." },
  { day: 15, phase: "javascript", title: "async/await is sugar", blurb: "The state machine the compiler generates underneath it." },
  { day: 16, phase: "javascript", title: "Garbage collection and memory leaks", blurb: "How closures accidentally keep things alive, and how to see it happen." },
  { day: 17, phase: "javascript", title: "ESM vs CommonJS", blurb: "Live bindings vs copies, circular imports, and the interop pain between them." },
  { day: 18, phase: "javascript", title: "Proxies and Reflect", blurb: "What metaprogramming buys you, and what it costs at runtime." },

  // TypeScript
  { day: 19, phase: "typescript", title: "Structural typing", blurb: "Why TypeScript's model isn't Java's, and what that changes about design." },
  { day: 20, phase: "typescript", title: "Generics that infer", blurb: "Writing generics so callers never have to spell out a type parameter." },
  { day: 21, phase: "typescript", title: "Conditional types and infer", blurb: "Types that compute an answer instead of just labeling a shape." },
  { day: 22, phase: "typescript", title: "Mapped and template literal types", blurb: "Deriving new types from existing ones instead of hand-writing duplicates." },
  { day: 23, phase: "typescript", title: "Discriminated unions", blurb: "Modeling state so the invalid combinations can't be represented at all." },
  { day: 24, phase: "typescript", title: "unknown vs any vs never", blurb: "Using each on purpose instead of any being a universal escape hatch." },
  { day: 25, phase: "typescript", title: "Variance", blurb: "Why Dog[] isn't safely assignable to Animal[] in every direction." },

  // DOM / a11y / CSS
  { day: 26, phase: "markup-css", title: "Semantic HTML as the a11y baseline", blurb: "What you get for free before a single ARIA attribute is written." },
  { day: 27, phase: "markup-css", title: "ARIA: when it helps, when it hurts", blurb: "The most common ARIA usage that makes a page less accessible, not more." },
  { day: 28, phase: "markup-css", title: "Keyboard navigation and focus", blurb: "What most SPAs get wrong the moment you stop using a mouse." },
  { day: 29, phase: "markup-css", title: "The flexbox mental model", blurb: "Main axis, cross axis, and how grow/shrink/basis actually resolve together." },
  { day: 30, phase: "markup-css", title: "The grid mental model", blurb: "Explicit vs implicit tracks, fr units, and what subgrid actually fixes." },
  { day: 31, phase: "markup-css", title: "Cascade layers and container queries", blurb: "Modern CSS features that are architecture decisions, not just new syntax." },
  { day: 32, phase: "markup-css", title: "Fluid layout beyond media queries", blurb: "Intrinsic sizing and clamp() — responsive design without breakpoint soup." },
  { day: 33, phase: "markup-css", title: "CSS performance", blurb: "What's cheap (opacity/transform), what triggers layout, and why it matters." },

  // Rendering
  { day: 34, phase: "rendering", title: "The virtual DOM isn't \"faster\"", blurb: "What it actually buys you, since raw DOM diffing was never the bottleneck." },
  { day: 35, phase: "rendering", title: "Reconciliation and keys", blurb: "Why reordering a list without keys silently corrupts component state." },
  { day: 36, phase: "rendering", title: "Fiber", blurb: "Why React can pause, resume, and interrupt a render mid-flight." },
  { day: 37, phase: "rendering", title: "What a re-render actually costs", blurb: "Why it's not the villain most performance advice treats it as." },
  { day: 38, phase: "rendering", title: "useEffect timing and cleanup", blurb: "The dependency array as a correctness tool, not a lint rule to silence." },
  { day: 39, phase: "rendering", title: "Custom hooks as composition", blurb: "Writing hooks that compose behavior, not just extracted useState calls." },
  { day: 40, phase: "rendering", title: "What Context actually re-renders", blurb: "And the specific cases where it's the wrong tool for the job." },
  { day: 41, phase: "rendering", title: "Server vs Client Components", blurb: "What actually runs where, and why it changes what ships to the browser." },
  { day: 42, phase: "rendering", title: "Suspense and streaming", blurb: "How the loading waterfall really resolves under the boundary." },
  { day: 43, phase: "rendering", title: "State colocation, and its ceiling", blurb: "Why \"lift state up\" stops being good advice past a certain point." },

  // Architecture
  { day: 44, phase: "architecture", title: "Local vs global vs server state", blurb: "Three different problems that get solved with one reflexive tool." },
  { day: 45, phase: "architecture", title: "Why \"just add Redux\" is the wrong question", blurb: "What to ask before reaching for any global state library." },
  { day: 46, phase: "architecture", title: "Request waterfalls", blurb: "How they form in data fetching, and the patterns that avoid them." },
  { day: 47, phase: "architecture", title: "Client caching strategy", blurb: "Stale-while-revalidate as a deliberate design decision, not a default." },
  { day: 48, phase: "architecture", title: "Optimistic updates", blurb: "How to show the update immediately without lying when it fails." },
  { day: 49, phase: "architecture", title: "Forms at scale", blurb: "Controlled vs uncontrolled, and why validation timing is the hard part." },
  { day: 50, phase: "architecture", title: "Designing a component API", blurb: "Props as a contract with callers, not a dumping ground for internals." },

  // Performance
  { day: 51, phase: "performance", title: "Core Web Vitals", blurb: "What LCP, INP, and CLS actually measure, and what moves each one." },
  { day: 52, phase: "performance", title: "Reading a DevTools performance trace", blurb: "Finding the real bottleneck instead of guessing from the flame chart." },
  { day: 53, phase: "performance", title: "Bundle analysis", blurb: "Finding what's actually bloating the JS, and why tree-shaking sometimes fails." },
  { day: 54, phase: "performance", title: "Code-splitting strategy", blurb: "Splitting by route or component without just moving the waterfall." },
  { day: 55, phase: "performance", title: "memo, useMemo, useCallback", blurb: "When they actually help, and when they're just theater." },
  { day: 56, phase: "performance", title: "Virtualization", blurb: "Rendering 10,000 rows by actually rendering about 20 of them." },
  { day: 57, phase: "performance", title: "Image and font loading strategy", blurb: "Preload, priority hints, and preventing layout shift on arrival." },
  { day: 58, phase: "performance", title: "Debounce, throttle, requestAnimationFrame", blurb: "Matching expensive work to the clock it should actually run on." },

  // Testing
  { day: 59, phase: "testing", title: "The frontend testing pyramid", blurb: "Why it's shaped differently here than it is on the backend." },
  { day: 60, phase: "testing", title: "Unit-testing logic vs testing components", blurb: "Different goals, different tools — and why conflating them backfires." },
  { day: 61, phase: "testing", title: "Testing Library philosophy", blurb: "Testing behavior a user would see, not implementation details." },
  { day: 62, phase: "testing", title: "Mocking the network honestly", blurb: "Mocking without quietly lying about what a real request does." },
  { day: 63, phase: "testing", title: "E2E testing and flake", blurb: "What belongs at this layer, and treating flake as a design problem." },
  { day: 64, phase: "testing", title: "Visual regression testing", blurb: "The cases where the pixels genuinely are the spec." },

  // Platform
  { day: 65, phase: "platform", title: "XSS", blurb: "The real attack, and why dangerouslySetInnerHTML is one symptom of it." },
  { day: 66, phase: "platform", title: "CSRF, CORS, and cookies", blurb: "What each one actually defends against — they're not interchangeable." },
  { day: 67, phase: "platform", title: "Content Security Policy", blurb: "As a real defense layer, not a header you paste in and forget." },
  { day: 68, phase: "platform", title: "Supply chain risk", blurb: "What you're actually trusting every time you run npm install." },
  { day: 69, phase: "platform", title: "How a bundler works", blurb: "Module graphs, tree-shaking, and code splitting, from first principles." },
  { day: 70, phase: "platform", title: "Webpack vs Vite vs Turbopack", blurb: "What's genuinely different underneath, not just the marketing." },
  { day: 71, phase: "platform", title: "CI/CD for frontend", blurb: "What should block a merge, and what's just noise that trains people to ignore CI." },

  // Systems
  { day: 72, phase: "systems", title: "Reading unfamiliar source code", blurb: "A deliberate way in, instead of scrolling until something looks familiar." },
  { day: 73, phase: "systems", title: "Debugging as hypothesis-testing", blurb: "Forming a falsifiable guess before changing a single line." },
  { day: 74, phase: "systems", title: "Writing a design doc", blurb: "For a frontend architecture decision that's expensive to reverse." },
  { day: 75, phase: "systems", title: "Code review as teaching", blurb: "Using review comments to raise the bar, not just to gate a merge." },
  { day: 76, phase: "systems", title: "Why frontend estimates are wrong", blurb: "And specifically which direction they're wrong in, and why." },
  { day: 77, phase: "systems", title: "SSR vs SSG vs ISR vs CSR", blurb: "Choosing with actual tradeoffs for the product, not a framework default." },
  { day: 78, phase: "systems", title: "When not to reach for a framework", blurb: "Recognizing when the abstraction costs more than the problem it solves." },
];

export function curriculumProgress() {
  const written = curriculum.filter((d) => d.postSlug).length;
  return { written, total: curriculum.length };
}

export function curriculumByPhase() {
  return phases.map((phase) => ({
    phase,
    days: curriculum.filter((d) => d.phase === phase.id),
  }));
}

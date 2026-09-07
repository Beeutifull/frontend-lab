import type { Metadata } from "next";
import { siteConfig } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "About",
  description: "What this log is, and what it isn't.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-heading text-4xl font-black text-fg">About</h1>

      <div className="prose mt-8">
        <p>
          I&apos;m {siteConfig.author.name}. This is a public record of
          becoming a genuinely excellent frontend engineer — not a
          highlight reel, not a course, not content marketing for a
          product. If something here is wrong, it stays wrong in the
          archive; corrections get their own dated entry instead of a
          silent edit.
        </p>
        <p>
          The mechanism is simple: build something, write down what
          actually happened, publish the code next to the writing. Repeat
          often enough and a track record accumulates that&apos;s harder
          to fake than a portfolio.
        </p>
        <h2>What you&apos;ll find here</h2>
        <ul>
          <li>
            Write-ups on real problems worked through — rendering
            behavior, browser internals, framework internals, performance,
            architecture decisions.
          </li>
          <li>
            Runnable examples in the same repository, linked from the
            posts that reference them.
          </li>
          <li>
            Occasional teardown of other people&apos;s code or my own past
            code, done honestly.
          </li>
        </ul>
        <h2>What you won&apos;t</h2>
        <ul>
          <li>Sponsored content or affiliate links.</li>
          <li>Claims presented with more confidence than the evidence supports.</li>
          <li>Finished-looking work that was actually still being figured out.</li>
        </ul>
      </div>
    </div>
  );
}

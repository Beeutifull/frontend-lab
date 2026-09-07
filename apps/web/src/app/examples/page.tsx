import type { Metadata } from "next";
import Link from "next/link";
import { examples, exampleGithubUrl } from "@/lib/examples";

export const metadata: Metadata = {
  title: "Examples",
  description: "Runnable code that backs up the writing — every claim, checked against real code.",
};

const statusLabel: Record<string, string> = {
  done: "Done",
  "in-progress": "In progress",
  planned: "Planned",
};

export default function ExamplesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-black text-fg">Examples</h1>
      <p className="mt-3 max-w-xl text-fg-muted">
        Every non-trivial claim in the writing gets a runnable example next
        to it. Code lives in the same repository as this site, under{" "}
        <code className="font-mono text-sm text-fg">/examples</code>.
      </p>

      <div className="mt-12 grid gap-px overflow-hidden border border-border sm:grid-cols-2">
        {examples.map((example) => (
          <div
            key={example.slug}
            className="flex flex-col gap-3 bg-bg-elevated p-6"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-fg-faint">
              <span>{statusLabel[example.status]}</span>
              {example.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <h2 className="font-heading text-xl font-bold text-fg">
              {example.title}
            </h2>
            <p className="text-sm text-fg-muted">{example.description}</p>
            <div className="mt-auto flex gap-4 pt-2 font-mono text-xs uppercase tracking-widest">
              <a
                href={exampleGithubUrl(example)}
                target="_blank"
                rel="noreferrer"
                className="text-fg underline decoration-accent underline-offset-4 hover:text-accent"
              >
                Code →
              </a>
              {example.postSlug && (
                <Link
                  href={`/blog/${example.postSlug}`}
                  className="text-fg-muted hover:text-fg"
                >
                  Write-up →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { siteConfig } from "@/lib/site.config";

export type ExampleStatus = "planned" | "in-progress" | "done";

export type Example = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  status: ExampleStatus;
  /** Path to the example's folder, relative to the repo root. */
  path: string;
  /** Optional: slug of a companion write-up in /blog. */
  postSlug?: string;
};

/**
 * Manual manifest of runnable code examples living under /examples at the
 * repo root. Kept as plain data (not a filesystem scan) so an example can
 * be listed here as "planned" before any code exists — the point is to
 * track what's being worked on, not just what's finished.
 */
export const examples: Example[] = [
  {
    slug: "render-lifecycle-lab",
    title: "React render lifecycle, instrumented",
    description:
      "A minimal React app wired with render counters and effect logging, used to build real intuition for when and why components re-render.",
    tags: ["react", "rendering", "fundamentals"],
    status: "planned",
    path: "examples/render-lifecycle-lab",
    postSlug: "why-this-log-exists",
  },
];

export function exampleGithubUrl(example: Example) {
  return `${siteConfig.repoUrl}/tree/main/${example.path}`;
}

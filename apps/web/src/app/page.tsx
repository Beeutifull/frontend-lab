import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/post-card";
import { siteConfig } from "@/lib/site.config";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="border-b border-border py-20 sm:py-28">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Log 001 — in progress
        </p>
        <h1 className="max-w-4xl font-pixel text-2xl font-bold leading-[1.4] text-fg sm:text-4xl md:text-[2.75rem]">
          {siteConfig.tagline}
        </h1>
        <p className="mt-6 max-w-xl font-normal text-lg text-fg-muted">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest">
          <Link
            href="/blog"
            className="border border-fg px-5 py-3 text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Read the log →
          </Link>
          <Link
            href="/examples"
            className="px-5 py-3 text-fg-muted transition-colors hover:text-fg"
          >
            Browse examples →
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
            Latest entries
          </h2>
          <Link
            href="/blog"
            className="font-mono text-xs uppercase tracking-widest text-fg-muted hover:text-fg"
          >
            All posts →
          </Link>
        </div>
        {posts.length > 0 ? (
          <div>
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="border border-dashed border-border p-8 text-center text-fg-muted">
            No entries yet — the first one lands soon.
          </p>
        )}
      </section>
    </div>
  );
}

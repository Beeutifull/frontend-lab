import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/post-card";

export const metadata: Metadata = {
  title: "Writing",
  description: "Every entry, in order — the deliberate-practice log.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-black text-fg">Writing</h1>
      <p className="mt-3 max-w-xl text-fg-muted">
        Every entry, in order. No polish pass after the fact — mistakes and
        revisions stay visible.
      </p>
      <div className="mt-12">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="border border-dashed border-border p-8 text-center text-fg-muted">
            No entries yet — the first one lands soon.
          </p>
        )}
      </div>
    </div>
  );
}

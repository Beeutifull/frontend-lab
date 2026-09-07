import Link from "next/link";
import type { Post } from "@/lib/posts";
import { LangBadge } from "@/components/lang-badge";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block border-b border-border py-7 first:pt-0"
    >
      <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-fg-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
        <LangBadge lang={post.lang} />
        {post.draft && (
          <span className="text-accent">· draft</span>
        )}
      </div>
      {/* Silkscreen (font-pixel) has no č/ć/š/ž/đ glyphs — Serbian
          titles fall back to Fraunces (font-heading), which does. */}
      <h2
        className={
          post.lang === "sr"
            ? "font-heading text-xl font-black leading-snug text-fg transition-colors group-hover:text-accent sm:text-2xl"
            : "font-pixel text-lg font-bold leading-snug text-fg transition-colors group-hover:text-accent sm:text-xl"
        }
      >
        {post.title}
      </h2>
      <p className="mt-2 max-w-2xl text-fg-muted">{post.description}</p>
      {post.tags?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-faint">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      )}
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { Mdx } from "@/lib/mdx";
import { LangBadge } from "@/components/lang-badge";
import { curriculum, phases } from "@/lib/curriculum";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      locale: post.lang === "sr" ? "sr_RS" : "en_US",
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post || (post.draft && process.env.NODE_ENV !== "development")) {
    notFound();
  }

  const curriculumEntry = post.curriculumDay
    ? curriculum.find((d) => d.day === post.curriculumDay)
    : undefined;
  const curriculumPhase = curriculumEntry
    ? phases.find((p) => p.id === curriculumEntry.phase)
    : undefined;

  return (
    <article
      lang={post.lang}
      className="mx-auto max-w-3xl px-6 py-16"
    >
      <header className="mb-12 border-b border-border pb-8">
        {curriculumEntry && (
          <Link
            href="/curriculum"
            className="mb-4 inline-block font-mono text-xs uppercase tracking-widest text-accent hover:underline"
          >
            Curriculum · Day {String(curriculumEntry.day).padStart(2, "0")} /{" "}
            {curriculum.length} · {curriculumPhase?.title}
          </Link>
        )}
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-fg-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
          <LangBadge lang={post.lang} />
        </div>
        {/* Silkscreen (font-pixel) has no č/ć/š/ž/đ glyphs — Serbian
            titles fall back to Fraunces (font-heading), which does. */}
        <h1
          className={
            post.lang === "sr"
              ? "font-heading text-3xl font-black leading-tight text-fg sm:text-4xl"
              : "font-pixel text-2xl font-bold leading-tight text-fg sm:text-3xl"
          }
        >
          {post.title}
        </h1>
        <p className="mt-4 font-normal text-lg text-fg-muted">{post.description}</p>
        {post.tags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-faint">
            {post.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        )}
      </header>
      <div className="prose">
        <Mdx source={post.content} />
      </div>
    </article>
  );
}

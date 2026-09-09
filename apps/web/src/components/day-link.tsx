import Link from "next/link";
import { getPostByCurriculumId, type PostLang } from "@/lib/posts";

/**
 * Renders a curriculum-day reference ("yesterday", "Track 1, Day 37")
 * as a real link when that day has been written, or as plain muted
 * text when it hasn't — resolved from curriculum.ts/posts.ts at build
 * time instead of being a hand-typed string that has to be found and
 * fixed manually once there are 10+ posts referencing each other.
 */
export function DayLink({
  id,
  lang = "en",
  children,
}: {
  /**
   * String, not number: JSX numeric expression containers (`id={1}`)
   * don't survive next-mdx-remote's inline-JSX parsing here — they
   * arrive as `undefined`. Plain string attributes (`id="1"`) do.
   */
  id: string;
  lang?: PostLang;
  children: React.ReactNode;
}) {
  const post = getPostByCurriculumId(Number(id), lang);

  if (!post) {
    return <span className="text-fg-muted italic">{children}</span>;
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="text-accent italic underline decoration-accent underline-offset-4 hover:text-fg"
    >
      {children}
    </Link>
  );
}

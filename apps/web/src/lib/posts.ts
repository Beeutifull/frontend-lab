import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

export type PostLang = "en" | "sr";

export type PostFrontmatter = {
  title: string;
  description: string;
  /** ISO date string, e.g. "2026-01-15" */
  date: string;
  tags: string[];
  draft?: boolean;
  /** Defaults to "en" when omitted — most posts don't need to set this. */
  lang?: PostLang;
  /** Set when this post is a day in /curriculum — must match a curriculum.ts entry's `id`. */
  curriculumId?: number;
  /**
   * Set when this post is a translation of another post — the slug of
   * the original. Not required: most posts exist in one language only.
   * When set, this post is left out of getAllPosts() (so the log/RSS
   * don't show the same day twice) but is still a real, linkable,
   * sitemap-indexed page, reachable from the original via the language
   * toggle on the post page.
   */
  translationOf?: string;
};

export type Post = {
  slug: string;
  content: string;
  readingTime: string;
  lang: PostLang;
} & Omit<PostFrontmatter, "lang">;

function readPostFile(slug: string): Post {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as PostFrontmatter;

  return {
    slug,
    content,
    readingTime: readingTime(content).text,
    ...frontmatter,
    lang: frontmatter.lang ?? "en",
  };
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getAllPosts({
  includeDrafts = process.env.NODE_ENV === "development",
}: { includeDrafts?: boolean } = {}): Post[] {
  return getPostSlugs()
    .map(readPostFile)
    .filter((post) => includeDrafts || !post.draft)
    .filter((post) => !post.translationOf)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Every real post, including translations — for the sitemap, not the log. */
export function getAllPostsIncludingTranslations({
  includeDrafts = process.env.NODE_ENV === "development",
}: { includeDrafts?: boolean } = {}): Post[] {
  return getPostSlugs()
    .map(readPostFile)
    .filter((post) => includeDrafts || !post.draft);
}

export function getPostBySlug(slug: string): Post | null {
  try {
    return readPostFile(slug);
  } catch {
    return null;
  }
}

/**
 * The other language's version of a post, if one exists — follows
 * `translationOf` in whichever direction it's stored. Returns null for
 * most posts, which don't have a translation.
 */
export function getTranslation(post: Post): Post | null {
  if (post.translationOf) return getPostBySlug(post.translationOf);
  const match = getPostSlugs()
    .map(readPostFile)
    .find((p) => p.translationOf === post.slug);
  return match ?? null;
}

/**
 * The post for a given curriculum day, preferring `preferLang` if a
 * post exists in that language, otherwise whichever language exists.
 * Returns null if that day hasn't been written in any language yet.
 * Used by <DayLink> so in-post references like "yesterday" or "Day 37"
 * resolve to a real link automatically instead of being hand-maintained
 * strings that drift as more days get written.
 */
export function getPostByCurriculumId(
  id: number,
  preferLang: PostLang = "en"
): Post | null {
  const matches = getAllPostsIncludingTranslations().filter(
    (p) => p.curriculumId === id
  );
  return matches.find((p) => p.lang === preferLang) ?? matches[0] ?? null;
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags ?? []) tags.add(tag);
  }
  return [...tags].sort();
}

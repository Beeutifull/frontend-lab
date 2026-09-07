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
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  try {
    return readPostFile(slug);
  } catch {
    return null;
  }
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags ?? []) tags.add(tag);
  }
  return [...tags].sort();
}

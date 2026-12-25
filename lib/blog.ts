import fs from "node:fs";
import type { Dirent } from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/locales";

/**
 * Blog posts live in the repository as MDX files, one per language:
 *   content/blog/<slug>/fa.mdx
 *   content/blog/<slug>/en.mdx
 * Each file starts with frontmatter (`title`, `description`, `date`) that becomes
 * the post's own SEO metadata for that language. Posts are read at build time
 * and prerendered as static pages, so no server is ever needed.
 */

export type PostMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
};

export type Post = PostMeta & { body: string };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const LOCALES: readonly Locale[] = ["fa", "en"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function parseFrontmatter(raw: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return null;
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^\s*([A-Za-z][\w-]*)\s*:\s*(.*?)\s*$/.exec(line);
    if (!pair) continue;
    let value = pair[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[pair[1]] = value;
  }
  return { data, body: match[2].trim() };
}

function readPost(slug: string, locale: Locale): Post | null {
  let raw: string;
  try {
    raw = fs.readFileSync(path.join(BLOG_DIR, slug, `${locale}.mdx`), "utf8");
  } catch {
    return null;
  }
  const parsed = parseFrontmatter(raw);
  if (!parsed) return null;
  const { title, description, date } = parsed.data;
  if (!title || !description || !date || !DATE.test(date)) return null;
  return { slug, locale, title, description, date, body: parsed.body };
}

/** Slugs of every post that has both language files, sorted by slug. */
export function getPostSlugs(): string[] {
  let entries: Dirent[];
  try {
    entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) => LOCALES.every((locale) => readPost(slug, locale)))
    .sort();
}

/** Posts for one language, newest first. */
export function getPosts(locale: Locale): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(slug, locale))
    .filter((post): post is Post => post !== null)
    .map((post) => ({
      slug: post.slug,
      locale: post.locale,
      title: post.title,
      description: post.description,
      date: post.date,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPost(slug: string, locale: Locale): Post | null {
  return readPost(slug, locale);
}

/** Long, localized date for display; the raw ISO value goes in `dateTime`. */
export function formatPostDate(date: string, locale: Locale): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

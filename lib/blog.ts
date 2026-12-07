import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { MarketId } from "@/lib/markets";

/**
 * MDX blog, one folder per market: content/blog/<market>/<slug>.mdx
 *
 * Frontmatter:
 *   title        required
 *   description  required (meta description, 120 to 160 characters)
 *   date         required, YYYY-MM-DD, the real publish date
 *   updated      optional, YYYY-MM-DD
 *   keyword      optional, the row in the keyword map this post targets
 *   draft        optional, true keeps the post out of every build
 *
 * A post is live when its file is on the main branch, it is not a draft and its date is not in the future.
 * Files starting with "_" are never published.
 */
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  keyword?: string;
  body: string;
};

const dir = (market: MarketId) => path.join(process.cwd(), "content", "blog", market);
const iso = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "string" ? v.slice(0, 10) : "");

export function getPosts(market: MarketId): Post[] {
  const folder = dir(market);
  if (!fs.existsSync(folder)) return [];
  const includeDrafts = process.env.BLOG_INCLUDE_DRAFTS === "1";
  const today = new Date().toISOString().slice(0, 10);
  return fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(folder, file), "utf8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? ""),
        description: String(data.description ?? ""),
        date: iso(data.date),
        updated: iso(data.updated) || undefined,
        keyword: data.keyword ? String(data.keyword) : undefined,
        draft: data.draft === true,
        body: content,
      };
    })
    .filter((p) => p.title && p.date && (includeDrafts || (!p.draft && p.date <= today)))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ draft: _draft, ...post }) => post);
}

export const getPost = (market: MarketId, slug: string) => getPosts(market).find((p) => p.slug === slug);

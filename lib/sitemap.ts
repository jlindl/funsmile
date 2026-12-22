import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import type { MarketId } from "@/lib/markets";
import { flavourBases } from "@/lib/products";
import { blogPostPath, flavourAlternates, flavourPath, hasPage, pageAlternates, pagePath, type PageKey } from "@/lib/routes";
import { abs, LAB_REPORTS_READY } from "@/lib/site";

const STATIC_KEYS: PageKey[] = ["home", "hub", "fluoride", "adults", "nonMint", "kids", "faq"];

/**
 * Every indexable URL of one market, with its hreflang set where one exists.
 * No lastModified on static pages: there is no honest date to give. Posts use their own dates.
 */
export function marketSitemap(market: MarketId): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  const add = (path: string, languages?: Record<string, string>, lastModified?: string) =>
    out.push({ url: abs(path), ...(languages ? { alternates: { languages } } : {}), ...(lastModified ? { lastModified } : {}) });

  for (const key of STATIC_KEYS) if (hasPage(market, key)) add(pagePath(market, key), pageAlternates(key));
  for (const f of flavourBases) add(flavourPath(market, f.slug), flavourAlternates(f.slug));
  if (LAB_REPORTS_READY && hasPage(market, "labTests")) add(pagePath(market, "labTests"));

  const posts = getPosts(market);
  if (posts.length) {
    add(pagePath(market, "blog"), undefined, posts[0].updated ?? posts[0].date);
    for (const p of posts) add(blogPostPath(market, p.slug), undefined, p.updated ?? p.date);
  }
  return out;
}

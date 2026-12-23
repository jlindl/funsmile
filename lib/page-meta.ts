import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/blog";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { getFlavour } from "@/lib/products";
import { blogPostPath, flavourAlternates, flavourPath, pageAlternates, pagePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { LAB_REPORTS_READY } from "@/lib/site";

/** Metadata builders, one per page type. Route files call these and nothing else. */

export function homeMetadata(market: MarketId): Metadata {
  const h = getContent(market).home;
  return pageMetadata({ market, path: pagePath(market, "home"), title: h.metaTitle, description: h.metaDescription, alternates: pageAlternates("home"), og: "home", absoluteTitle: true });
}

export function shellMetadata(market: MarketId, key: "hub" | "fluoride" | "adults" | "nonMint" | "kids" | "labTests"): Metadata {
  const page = getContent(market).pages[key];
  if (!page) throw new Error(`No "${key}" content for market "${market}"`);
  return pageMetadata({
    market,
    path: pagePath(market, key),
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: pageAlternates(key),
    noindex: key === "labTests" && !LAB_REPORTS_READY,
    og: key === "labTests" ? "home" : key,
  });
}

export function faqMetadata(market: MarketId): Metadata {
  const f = getContent(market).faq;
  return pageMetadata({ market, path: pagePath(market, "faq"), title: f.metaTitle, description: f.metaDescription, alternates: pageAlternates("faq"), og: "faq" });
}

/** Social bio page. Noindex: it repeats the homepage form, so it should not compete with the homepage. */
export function waitlistMetadata(market: MarketId): Metadata {
  const w = getContent(market).waitlistPage;
  if (!w) throw new Error(`No waitlist page content for market "${market}"`);
  return pageMetadata({ market, path: pagePath(market, "waitlist"), title: w.metaTitle, description: w.metaDescription, noindex: true, og: "home" });
}

export function flavourMetadata(market: MarketId, slug: string): Metadata {
  const f = getFlavour(market, slug);
  if (!f) return {};
  return pageMetadata({ market, path: flavourPath(market, slug), title: f.metaTitle, description: f.metaDescription, alternates: flavourAlternates(slug), og: slug });
}

export function blogIndexMetadata(market: MarketId): Metadata {
  const b = getContent(market).blog;
  // An empty blog index is a thin page, so it stays out of the index until the first post is live.
  return pageMetadata({ market, path: pagePath(market, "blog"), title: b.metaTitle, description: b.metaDescription, noindex: getPosts(market).length === 0, og: "blog" });
}

export function blogPostMetadata(market: MarketId, slug: string): Metadata {
  const p = getPost(market, slug);
  if (!p) return {};
  return pageMetadata({
    market,
    path: blogPostPath(market, slug),
    title: p.title,
    description: p.description,
    og: "blog",
    article: { publishedTime: p.date, modifiedTime: p.updated },
  });
}

import type { Metadata } from "next";
import { markets, type MarketId } from "@/lib/markets";
import { pagePath, type Alternates } from "@/lib/routes";
import { abs, BRAND, CONTACT_EMAIL, IS_PRODUCTION, NET_QUANTITY, PUMP_VOLUME, SITE_URL } from "@/lib/site";
import type { Faq, VersionCopy } from "@/lib/content";
import type { Flavour } from "@/lib/products";

type PageMeta = {
  market: MarketId;
  /** Full path including the market prefix, e.g. "/us/faq". */
  path: string;
  title: string;
  description: string;
  /** Reciprocal hreflang set from lib/routes.ts. Leave out when the page has no true counterpart. */
  alternates?: Alternates;
  noindex?: boolean;
  /** Slug of the Open Graph image under /og/<market>/. */
  og: string;
  /** Use the title exactly as given instead of adding "| FunSmile". */
  absoluteTitle?: boolean;
  article?: { publishedTime: string; modifiedTime?: string };
};

/** One place that builds title, description, canonical, hreflang, robots and social tags for every page. */
export function pageMetadata(p: PageMeta): Metadata {
  const url = abs(p.path);
  const image = { url: abs(`/og/${p.market}/${p.og}`), width: 1200, height: 630, alt: p.title };
  const fullTitle = p.absoluteTitle ? p.title : `${p.title} | ${BRAND}`;
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url, ...(p.alternates && !p.noindex ? { languages: p.alternates } : {}) },
    // Anything that is not the production deployment stays out of search engines.
    robots: p.noindex || !IS_PRODUCTION ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: p.article ? "article" : "website",
      url,
      siteName: BRAND,
      locale: markets[p.market].ogLocale,
      title: fullTitle,
      description: p.description,
      images: [image],
      ...(p.article ? { publishedTime: p.article.publishedTime, modifiedTime: p.article.modifiedTime ?? p.article.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: p.description, images: [image.url] },
  };
}

/** Site-level metadata shared by a market's root layout. IDs come from env vars. */
export function rootMetadata(): Metadata {
  const other: Record<string, string> = {};
  if (process.env.BING_SITE_VERIFICATION) other["msvalidate.01"] = process.env.BING_SITE_VERIFICATION;
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: BRAND,
    title: { template: `%s | ${BRAND}`, default: BRAND },
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(Object.keys(other).length ? { other } : {}),
    },
  };
}

/* ------------------------------- JSON-LD ------------------------------- */

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationLd = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: abs("/icon.svg"),
  email: CONTACT_EMAIL,
});

export const websiteLd = (market: MarketId) => {
  const home = abs(pagePath(market, "home"));
  return {
    "@type": "WebSite",
    "@id": `${home}#website`,
    url: home,
    name: BRAND,
    inLanguage: markets[market].lang,
    publisher: { "@id": ORG_ID },
  };
};

export const faqLd = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

/** Product without offers or ratings: there is no price and there are no reviews before launch. */
export const productLd = (market: MarketId, flavour: Flavour, version: VersionCopy, path: string, image?: string) => ({
  "@type": "Product",
  name: `${BRAND} ${flavour.name} toothpaste, ${version.label.toLowerCase()}`,
  description: flavour.description,
  url: abs(path),
  category: "Toothpaste",
  brand: { "@type": "Brand", name: BRAND },
  ...(image ? { image: abs(image) } : {}),
  additionalProperty: [
    { "@type": "PropertyValue", name: "Flavour", value: flavour.name },
    { "@type": "PropertyValue", name: "Active ingredient", value: version.active },
    { "@type": "PropertyValue", name: "Format", value: `${PUMP_VOLUME} pump` },
    { "@type": "PropertyValue", name: "Net quantity", value: NET_QUANTITY },
  ],
  inLanguage: markets[market].lang,
});

export const articleLd = (a: { market: MarketId; path: string; title: string; description: string; date: string; updated?: string }) => ({
  "@type": "BlogPosting",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.updated ?? a.date,
  inLanguage: markets[a.market].lang,
  mainEntityOfPage: abs(a.path),
  image: abs(`/og/${a.market}/blog`),
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

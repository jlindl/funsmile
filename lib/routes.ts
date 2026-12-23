import { abs } from "@/lib/site";
import { DEFAULT_MARKET, marketIds, markets, type MarketId } from "@/lib/markets";

/** Every page type on the site. A market only has the keys listed for it in `paths`. */
export type PageKey = "home" | "hub" | "fluoride" | "adults" | "nonMint" | "kids" | "faq" | "labTests" | "blog" | "waitlist";

/** Path of each page inside its market, without the market prefix. Slugs are chosen per market from its keyword map. */
const paths: Record<MarketId, Partial<Record<PageKey, string>>> = {
  uk: {
    home: "/",
    hub: "/fluoride-free-toothpaste",
    fluoride: "/fluoride-toothpaste",
    adults: "/flavoured-toothpaste-for-adults",
    nonMint: "/non-mint-toothpaste",
    kids: "/kids-flavoured-toothpaste",
    faq: "/faq",
    labTests: "/lab-tests",
    blog: "/blog",
    waitlist: "/waitlist",
  },
  us: {
    home: "/",
    hub: "/hydroxyapatite-toothpaste",
    adults: "/flavored-toothpaste-for-adults",
    nonMint: "/non-mint-toothpaste",
    kids: "/kids-fluoride-free-toothpaste",
    faq: "/faq",
    labTests: "/lab-tests",
    blog: "/blog",
  },
};

/** Folder that holds the flavour pages in each market. */
const flavourBase: Record<MarketId, string> = { uk: "/flavours", us: "/flavors" };

/**
 * Pages that are true equivalents across markets and so get reciprocal hreflang.
 * Not listed on purpose: fluoride (UK only), waitlist (UK only, noindex), labTests (noindex), blog (each market has its own posts).
 */
const HREFLANG_KEYS: PageKey[] = ["home", "hub", "adults", "nonMint", "kids", "faq"];

const withBase = (market: MarketId, path: string) => {
  const base = markets[market].basePath;
  return path === "/" ? base || "/" : base + path;
};

export function hasPage(market: MarketId, key: PageKey) {
  return key in paths[market];
}

export function pagePath(market: MarketId, key: PageKey): string {
  const p = paths[market][key];
  if (!p) throw new Error(`Market "${market}" has no "${key}" page`);
  return withBase(market, p);
}

export const flavourPath = (market: MarketId, slug: string) => withBase(market, `${flavourBase[market]}/${slug}`);
export const blogPostPath = (market: MarketId, slug: string) => `${pagePath(market, "blog")}/${slug}`;
export const waitlistHref = (market: MarketId) => `${pagePath(market, "home")}#waitlist`;

export type Alternates = Record<string, string>;

function build(pathFor: (m: MarketId) => string | null): Alternates | undefined {
  const out: Alternates = {};
  for (const m of marketIds) {
    const p = pathFor(m);
    if (p) out[markets[m].lang] = abs(p);
  }
  // Only reciprocal sets count: a single entry would be a page with no counterpart.
  if (Object.keys(out).length < 2) return undefined;
  const xDefault = pathFor(DEFAULT_MARKET);
  if (xDefault) out["x-default"] = abs(xDefault);
  return out;
}

/** hreflang set for a page type, or undefined when the page has no genuine counterpart. */
export function pageAlternates(key: PageKey): Alternates | undefined {
  if (!HREFLANG_KEYS.includes(key)) return undefined;
  return build((m) => (hasPage(m, key) ? pagePath(m, key) : null));
}

/** hreflang set for a flavour page. Every market sells every flavour. */
export function flavourAlternates(slug: string): Alternates | undefined {
  return build((m) => flavourPath(m, slug));
}

/**
 * Market config. One domain, one subfolder per country.
 *
 * To add a market (for example Poland at /pl/):
 *   1. Add an entry here.
 *   2. Add its paths in lib/routes.ts.
 *   3. Add content/pl/ (copy the shape of content/us/, write new text, never translate-and-paste).
 *   4. Copy app/us/ to app/pl/ and change the market id in each file.
 *   5. Add content/blog/pl/ and a row in docs/seo/content-plan.md.
 * hreflang, sitemaps, the country banner and the waitlist pick the new market up from this file.
 */
export type MarketId = "uk" | "us";
export type Version = "fluoride" | "fluoride-free";

export type Market = {
  id: MarketId;
  /** URL prefix. Empty for the root market. */
  basePath: "" | `/${string}`;
  /** BCP 47 tag used for <html lang> and hreflang. */
  lang: string;
  ogLocale: string;
  currency: string;
  /** Country name shown in the market banner. */
  name: string;
  /** ISO country codes (from Vercel's x-vercel-ip-country header) that belong to this market. */
  countries: string[];
  /** Product versions sold in this market. The US never gets "fluoride". */
  versions: Version[];
};

export const markets: Record<MarketId, Market> = {
  uk: {
    id: "uk",
    basePath: "",
    lang: "en-GB",
    ogLocale: "en_GB",
    currency: "GBP",
    name: "United Kingdom",
    countries: ["GB"],
    versions: ["fluoride", "fluoride-free"],
  },
  us: {
    id: "us",
    basePath: "/us",
    lang: "en-US",
    ogLocale: "en_US",
    currency: "USD",
    name: "United States",
    countries: ["US"],
    versions: ["fluoride-free"],
  },
};

export const marketIds = Object.keys(markets) as MarketId[];
/** The root market, also used for hreflang x-default. */
export const DEFAULT_MARKET: MarketId = "uk";

export const isMarketId = (v: unknown): v is MarketId => typeof v === "string" && v in markets;

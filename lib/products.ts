import { getContent, type FlavourCopy } from "@/lib/content";
import { markets, type MarketId, type Version } from "@/lib/markets";

export type { Version } from "@/lib/markets";
/** @deprecated old name, kept so the homepage sections keep compiling. */
export type Formula = Version;

export { LAUNCH_YEAR, NET_QUANTITY as PACK_SIZE } from "@/lib/site";

/** Market-neutral flavour data. Names and all other copy live in content/<market>/. */
export type FlavourBase = {
  slug: string;
  /** Pack colours, used for card tints and accents. */
  colour: string;
  soft: string;
  deep: string;
  pop: string;
  /**
   * Approved pack renders, per version. Leave a version out until its final artwork exists:
   * the site then draws a plain placeholder pump instead (components/PackArt.tsx).
   * [PLACEHOLDER] Only the UK fluoride Blue Raspberry render is current. The old watermelon
   * and cotton candy renders carried retired flavour names and an on-pack claim, so they were removed.
   */
  art: Partial<Record<Version, string>>;
};

export const flavourBases: FlavourBase[] = [
  {
    slug: "blue-raspberry",
    colour: "#1f4fd8",
    soft: "#e1e9fc",
    deep: "#0b2f9e",
    pop: "#4fe0cf",
    art: { fluoride: "/products/blue-raspberry.png" },
  },
  {
    slug: "strawberry-smile",
    colour: "#ff3d97",
    soft: "#ffe2f0",
    deep: "#c81f6f",
    pop: "#43c6f5",
    art: {},
  },
  {
    slug: "watermelon-wave",
    colour: "#ff3b5c",
    soft: "#ffe3e8",
    deep: "#0f7a3d",
    pop: "#2fbf5f",
    art: {},
  },
];

export type Flavour = FlavourBase & FlavourCopy;

export function getFlavours(market: MarketId): Flavour[] {
  const copy = getContent(market).flavours;
  return flavourBases.map((b) => ({ ...b, ...copy[b.slug] }));
}

export const getFlavour = (market: MarketId, slug: string) => getFlavours(market).find((f) => f.slug === slug);

/** The version a market shows first. */
export const defaultVersion = (market: MarketId): Version => markets[market].versions[0];

/* ------------------------------------------------------------------ */
/* UK-only exports used by the current UK homepage sections.          */
/* The hero rebuild can keep using these or switch to getFlavours().  */
/* ------------------------------------------------------------------ */
export const flavours = getFlavours("uk");
export const formulas = getContent("uk").versions as Record<Version, NonNullable<ReturnType<typeof getContent>["versions"]["fluoride"]>>;

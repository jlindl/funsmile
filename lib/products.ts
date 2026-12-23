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
   * The fluoride renders use the 29 Nov 2026 print files. There is no fluoride free artwork yet.
   */
  art: Partial<Record<Version, string>>;
};

export const flavourBases: FlavourBase[] = [
  { slug: "blue-raspberry", colour: "#2346d8", soft: "#e1e9fc", deep: "#18278a", pop: "#2ec5f5", art: { fluoride: "/products/blue-raspberry.webp" } },
  { slug: "strawberry-smile", colour: "#e4173e", soft: "#ffe3e8", deep: "#a50f2b", pop: "#ffc2df", art: { fluoride: "/products/strawberry-smile.webp" } },
  { slug: "watermelon-wave", colour: "#ff6b81", soft: "#ffeaed", deep: "#0f7a3d", pop: "#04993b", art: { fluoride: "/products/watermelon-wave.webp" } },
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

import type { MarketId, Version } from "@/lib/markets";
import type { PageKey } from "@/lib/routes";
import uk from "@/content/uk";
import us from "@/content/us";

/**
 * Shape of a market's copy. Each market writes its own text in content/<market>/.
 * Never copy sentences between markets: Google treats near-identical text on /
 * and /us/ as duplicates, and the claims rules differ per market.
 */
export type Faq = { q: string; a: string };
export type LinkItem = { href: string; label: string };

export type FlavourCopy = {
  name: string;
  short: string;
  tagline: string;
  description: string;
  notes: string[];
  metaTitle: string;
  metaDescription: string;
  /** Two or three short paragraphs shown on the flavour page. */
  body: string[];
};

export type VersionCopy = {
  label: string;
  title: string;
  active: string;
  blurb: string;
  points: string[];
};

export type ShellSection = { h2: string; body?: string[]; bullets?: string[]; links?: LinkItem[] };

/** A lean content page: heading, intro, a few sections, a facts table and FAQs. */
export type ShellPage = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: ShellSection[];
  facts?: [string, string][];
  faqs?: Faq[];
};

export type MarketContent = {
  ui: {
    announce: string;
    announceCta: string;
    notify: string;
    notifyLong: string;
    skip: string;
    menuOpen: string;
    menuClose: string;
    footerBlurb: string;
    footerFlavoursTitle: string;
    footerLearnTitle: string;
    footerFactsTitle: string;
    footerFacts: string[];
    footerLegal: string;
    backToTop: string;
    breadcrumbHome: string;
    flavoursLabel: string;
    factsTitle: string;
    faqTitle: string;
    relatedTitle: string;
    allFlavours: string;
    versionsTitle: string;
    comingBadge: string;
    packSoon: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
    cookieText: string;
    cookieAccept: string;
    cookieDecline: string;
  };
  nav: { key: PageKey; label: string }[];
  footerLearn: { key: PageKey; label: string }[];
  waitlist: {
    eyebrow: string;
    title: string;
    sub: string;
    legend: string;
    emailLabel: string;
    button: string;
    sending: string;
    doneTitle: string;
    doneBody: string;
    error: string;
    /** Shown under the form: who will email and that they can leave. */
    consent: string;
    share?: string;
    shareCopied?: string;
  };
  /** Pop-up shown once after a few seconds on the site. */
  popup: { title: string; body: string; close: string };
  /** The standalone page linked from social bios. Only markets with a "waitlist" path have it. */
  waitlistPage?: { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; intro: string; perks: string[] };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    chips: string[];
    flavoursTitle: string;
    flavoursSub: string;
    insideTitle: string;
    insideBody: string[];
    insideCta: string;
    pumpTitle: string;
    pumpBody: string[];
    faqs: Faq[];
    faqCta: string;
  };
  versions: Partial<Record<Version, VersionCopy>>;
  flavours: Record<string, FlavourCopy>;
  flavourPage: {
    factLabels: { version: string; active: string; format: string; net: string; launch: string; price: string };
    format: string;
    moreTitle: string;
  };
  pages: Partial<Record<"hub" | "fluoride" | "adults" | "nonMint" | "kids" | "labTests", ShellPage>>;
  faq: { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; intro: string; groups: { title: string; items: Faq[] }[] };
  blog: { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; intro: string; empty: string; readMore: string; published: string; updated: string; backToBlog: string };
};

const content: Record<MarketId, MarketContent> = { uk, us };

export const getContent = (market: MarketId) => content[market];

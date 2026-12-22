import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";
import { isMarketId, marketIds, markets, type MarketId } from "@/lib/markets";
import { flavourBases, getFlavour } from "@/lib/products";
import { hasPage, type PageKey } from "@/lib/routes";
import { SITE_HOST } from "@/lib/site";

/**
 * Open Graph images, 1200x630, generated at build time: /og/<market>/<slug>.
 * Slugs: home, hub, fluoride, adults, nonMint, kids, faq, blog and each flavour slug.
 * Text and colour only: no pack photos, prices or claims beyond the page title.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const PAGE_SLUGS: PageKey[] = ["home", "hub", "fluoride", "adults", "nonMint", "kids", "faq", "blog"];

export function generateStaticParams() {
  return marketIds.flatMap((market) => [
    ...PAGE_SLUGS.filter((k) => hasPage(market, k)).map((slug) => ({ market, slug })),
    ...flavourBases.map((f) => ({ market, slug: f.slug })),
  ]);
}

function titleFor(market: MarketId, slug: string): { title: string; colour: string } | null {
  const c = getContent(market);
  const flavour = getFlavour(market, slug);
  if (flavour) return { title: `${flavour.name} toothpaste`, colour: flavour.colour };
  if (slug === "home") return { title: c.home.h1, colour: "#ff3d97" };
  if (slug === "faq") return { title: c.faq.h1, colour: "#2346d8" };
  if (slug === "blog") return { title: c.blog.h1, colour: "#2346d8" };
  const page = c.pages[slug as "hub" | "fluoride" | "adults" | "nonMint" | "kids"];
  return page ? { title: page.h1, colour: slug === "hub" ? "#19a35a" : "#2346d8" } : null;
}

export async function GET(_req: Request, { params }: { params: Promise<{ market: string; slug: string }> }) {
  const { market, slug } = await params;
  const info = isMarketId(market) ? titleFor(market, slug) : null;
  if (!isMarketId(market) || !info) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: `linear-gradient(135deg, ${info.colour} 0%, #b94dd6 60%, #2ec5f5 100%)`, color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 54, fontWeight: 700 }}>funsmile</div>
        <div style={{ display: "flex", fontSize: info.title.length > 48 ? 64 : 84, fontWeight: 700, lineHeight: 1.05 }}>{info.title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
          <span>{SITE_HOST}{markets[market].basePath}</span>
          <span>{markets[market].name}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

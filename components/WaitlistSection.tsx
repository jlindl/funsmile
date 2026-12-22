import Waitlist from "@/components/sections/Waitlist";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { getFlavours } from "@/lib/products";

/** Server wrapper: hands the launch list form its market, flavours and copy. */
export default function WaitlistSection({ market }: { market: MarketId }) {
  const flavours = getFlavours(market).map((f) => ({ slug: f.slug, short: f.short, colour: f.colour }));
  return <Waitlist market={market} flavours={flavours} copy={getContent(market).waitlist} />;
}

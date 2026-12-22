import PackArt from "@/components/PackArt";
import type { MarketId } from "@/lib/markets";
import { defaultVersion, getFlavours } from "@/lib/products";

const fan = [
  { x: "-62%", rotate: -12, z: 1 },
  { x: "0%", rotate: 0, z: 3 },
  { x: "62%", rotate: 12, z: 2 },
];

/**
 * Static hero artwork: plain server-rendered markup, no JavaScript and no fade-in, so it
 * paints with the first HTML response. Any animated or scroll-driven hero should render
 * this (or an image of its first frame) underneath and animate on top, never start blank.
 */
export default function HeroPoster({ market, className = "" }: { market: MarketId; className?: string }) {
  const version = defaultVersion(market);
  return (
    <div className={`relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[520px] ${className}`}>
      <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square h-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-candy-soft via-white to-sky-soft" />
      {getFlavours(market).map((f, i) => (
        <div key={f.slug} className="absolute left-1/2 top-1/2" style={{ zIndex: fan[i].z, transform: `translate(-50%, -50%) translateX(${fan[i].x}) rotate(${fan[i].rotate}deg)` }}>
          <PackArt flavour={f} version={version} alt={`FunSmile ${f.name} toothpaste pump`} priority={i === 1} className="h-[270px] w-auto drop-shadow-[0_24px_24px_rgba(30,27,75,0.2)] sm:h-[430px]" />
        </div>
      ))}
    </div>
  );
}

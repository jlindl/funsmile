import PackArt from "@/components/PackArt";
import { WaitlistForm } from "@/components/sections/Waitlist";
import JsonLd from "@/components/seo/JsonLd";
import Bubbles from "@/components/ui/Bubbles";
import Icon from "@/components/ui/Icon";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { defaultVersion, getFlavours } from "@/lib/products";
import { pagePath } from "@/lib/routes";
import { breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";

const tilt = ["-rotate-12 translate-x-6", "z-10", "rotate-12 -translate-x-6"];

/** The launch list on its own page, for social bios. The form sits in the first screen on a phone. */
export default function WaitlistPageView({ market }: { market: MarketId }) {
  const c = getContent(market);
  const w = c.waitlistPage;
  if (!w) throw new Error(`No waitlist page content for market "${market}"`);
  const flavours = getFlavours(market);
  const path = pagePath(market, "waitlist");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-candy-deep via-[#9a35b8] to-berry text-white">
      <Bubbles count={8} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 font-display text-sm font-semibold">
            <Icon name="sparkle" className="h-4 w-4" />
            {w.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[0.98] tracking-tight text-balance sm:text-7xl">{w.h1}</h1>
          <p className="mt-4 text-lg text-white/90 sm:mt-5 sm:text-xl">{w.intro}</p>
          <WaitlistForm
            market={market}
            flavours={flavours.map((f) => ({ slug: f.slug, short: f.short, colour: f.colour }))}
            copy={c.waitlist}
            className="mt-6 sm:mt-8"
            shareUrl={`${abs(path)}?src=friend`}
          />
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-display font-semibold">
            {w.perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-candy-deep">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center">
          {flavours.map((f, i) => (
            <div key={f.slug} className={tilt[i]}>
              <PackArt
                flavour={f}
                version={defaultVersion(market)}
                alt={`FunSmile ${f.name} toothpaste pump`}
                priority={i === 0}
                className="h-[320px] w-auto drop-shadow-[0_28px_28px_rgba(30,27,75,0.35)] lg:h-[500px]"
              />
            </div>
          ))}
        </div>
      </div>
      <JsonLd
        data={breadcrumbLd([
          { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
          { name: w.metaTitle, path },
        ])}
      />
    </section>
  );
}

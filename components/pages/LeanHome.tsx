import Link from "next/link";
import Button from "@/components/ui/Button";
import FaqList from "@/components/FaqList";
import HeroPoster from "@/components/seo/HeroPoster";
import JsonLd from "@/components/seo/JsonLd";
import PackCard from "@/components/PackCard";
import WaitlistSection from "@/components/WaitlistSection";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { defaultVersion, getFlavours } from "@/lib/products";
import { pagePath } from "@/lib/routes";
import { faqLd } from "@/lib/seo";

/**
 * A lean, fully server-rendered homepage for a market. The US uses it today.
 * When the scroll-driven hero ships, swap the first <section> for it and keep the rest.
 */
export default function LeanHome({ market }: { market: MarketId }) {
  const c = getContent(market);
  const h = c.home;
  const version = defaultVersion(market);

  return (
    <>
      <section className="overflow-hidden bg-gradient-to-b from-white to-blush">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
          <div>
            <p className="inline-flex rounded-full bg-sky-soft px-4 py-2 font-display font-semibold text-sky-deep">{h.eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-balance">{h.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">{h.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button href="#waitlist" className="w-full sm:w-auto">{h.primaryCta}</Button>
              <Button href="#flavours" variant="outline" className="w-full sm:w-auto">{h.secondaryCta}</Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2 sm:gap-3">
              {h.chips.map((t) => (
                <li key={t} className="rounded-full bg-white px-4 py-1.5 font-display font-medium text-ink-soft shadow-sm ring-1 ring-line">{t}</li>
              ))}
            </ul>
          </div>
          <HeroPoster market={market} />
        </div>
      </section>

      <section id="flavours" className="scroll-mt-28 bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-[2.35rem] font-semibold leading-[1.05] tracking-tight sm:text-[3.4rem]">{h.flavoursTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">{h.flavoursSub}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {getFlavours(market).map((f) => (
              <PackCard key={f.slug} market={market} flavour={f} version={version} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-leaf-soft p-8 sm:p-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{h.insideTitle}</h2>
            {h.insideBody.map((p) => (
              <p key={p} className="mt-4 text-lg text-ink-muted">{p}</p>
            ))}
            <Link href={pagePath(market, "hub")} className="mt-6 inline-flex font-display text-lg font-semibold text-leaf underline underline-offset-4">
              {h.insideCta}
            </Link>
          </div>
          <div className="rounded-[2rem] bg-blush p-8 sm:p-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{h.pumpTitle}</h2>
            {h.pumpBody.map((p) => (
              <p key={p} className="mt-4 text-lg text-ink-muted">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{c.ui.faqTitle}</h2>
          <div className="mt-6">
            <FaqList faqs={h.faqs} />
          </div>
          <Link href={pagePath(market, "faq")} className="mt-6 inline-flex font-display text-lg font-semibold text-berry underline underline-offset-4">
            {h.faqCta}
          </Link>
        </div>
        <JsonLd data={faqLd(h.faqs)} />
      </section>

      <WaitlistSection market={market} />
    </>
  );
}

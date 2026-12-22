import FaqList from "@/components/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/pages/PageHero";
import WaitlistSection from "@/components/WaitlistSection";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { pagePath } from "@/lib/routes";
import { faqLd } from "@/lib/seo";

export default function FaqPageView({ market }: { market: MarketId }) {
  const c = getContent(market);
  const { faq } = c;
  return (
    <>
      <PageHero
        crumbs={[
          { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
          { name: faq.eyebrow, path: pagePath(market, "faq") },
        ]}
        eyebrow={faq.eyebrow}
        h1={faq.h1}
        intro={faq.intro}
      />
      <div className="mx-auto max-w-3xl space-y-12 px-5 pb-16 sm:px-8">
        {faq.groups.map((g) => (
          <section key={g.title}>
            <h2 className="font-display text-3xl font-semibold tracking-tight">{g.title}</h2>
            <div className="mt-6">
              <FaqList faqs={g.items} />
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={faqLd(faq.groups.flatMap((g) => g.items))} />
      <WaitlistSection market={market} />
    </>
  );
}

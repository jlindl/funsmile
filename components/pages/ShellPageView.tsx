import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/pages/PageHero";
import WaitlistSection from "@/components/WaitlistSection";
import { getContent, type ShellPage } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { hasPage, pagePath, type PageKey } from "@/lib/routes";
import { faqLd } from "@/lib/seo";

const RELATED: PageKey[] = ["hub", "fluoride", "adults", "nonMint", "kids", "faq"];

/** Renders a lean content page from a market's content file. All copy is server-rendered HTML. */
export default function ShellPageView({ market, pageKey, page }: { market: MarketId; pageKey: PageKey; page: ShellPage }) {
  const c = getContent(market);
  const path = pagePath(market, pageKey);
  const related = c.footerLearn.filter((l) => RELATED.includes(l.key) && l.key !== pageKey && hasPage(market, l.key));

  return (
    <>
      <PageHero
        crumbs={[
          { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
          { name: page.eyebrow, path },
        ]}
        eyebrow={page.eyebrow}
        h1={page.h1}
        intro={page.intro}
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-12">
          {page.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="font-display text-3xl font-semibold tracking-tight">{s.h2}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 text-lg text-ink-muted">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="rounded-2xl bg-mist px-4 py-3 font-display font-semibold text-ink-soft">{b}</li>
                  ))}
                </ul>
              )}
              {s.links && (
                <ul className="mt-5 flex flex-wrap gap-3">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex rounded-full bg-white px-5 py-2.5 font-display font-semibold text-berry ring-2 ring-berry/20 transition hover:ring-berry">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {page.faqs && (
            <section>
              <h2 className="font-display text-3xl font-semibold tracking-tight">{c.ui.faqTitle}</h2>
              <div className="mt-6">
                <FaqList faqs={page.faqs} />
              </div>
              <JsonLd data={faqLd(page.faqs)} />
            </section>
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
          {page.facts && (
            <div className="rounded-[2rem] bg-mist p-6">
              <h2 className="font-display text-xl font-semibold">{c.ui.factsTitle}</h2>
              <dl className="mt-4 divide-y divide-line">
                {page.facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="font-semibold text-ink-muted">{k}</dt>
                    <dd className="text-right font-display font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {related.length > 0 && (
            <nav aria-label={c.ui.relatedTitle} className="rounded-[2rem] p-6 ring-1 ring-line">
              <h2 className="font-display text-xl font-semibold">{c.ui.relatedTitle}</h2>
              <ul className="mt-4 space-y-3">
                {related.map((l) => (
                  <li key={l.key}>
                    <Link href={pagePath(market, l.key)} className="font-semibold text-berry underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <WaitlistSection market={market} />
    </>
  );
}

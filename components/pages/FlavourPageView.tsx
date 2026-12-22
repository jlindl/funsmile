import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import PackArt from "@/components/PackArt";
import WaitlistSection from "@/components/WaitlistSection";
import { getContent } from "@/lib/content";
import { markets, type MarketId } from "@/lib/markets";
import { defaultVersion, getFlavours, type Flavour } from "@/lib/products";
import { flavourPath, pagePath } from "@/lib/routes";
import { productLd } from "@/lib/seo";
import { LAUNCH_YEAR, NET_QUANTITY } from "@/lib/site";

/** Flavour page for any market. Shows only the versions that market sells. */
export default function FlavourPageView({ market, flavour: f }: { market: MarketId; flavour: Flavour }) {
  const c = getContent(market);
  const path = flavourPath(market, f.slug);
  const versions = markets[market].versions.flatMap((v) => {
    const copy = c.versions[v];
    return copy ? [{ id: v, ...copy }] : [];
  });
  const shown = defaultVersion(market);
  const others = getFlavours(market).filter((x) => x.slug !== f.slug);
  const labels = c.flavourPage.factLabels;

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: f.soft }}>
        <div aria-hidden className="absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full opacity-30 blur-3xl" style={{ background: f.colour }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-14 pt-6 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:py-20">
          <div className="relative flex h-[420px] items-center justify-center sm:h-[600px]">
            <div aria-hidden className="absolute aspect-square w-[min(84%,480px)] rounded-full bg-white/80" />
            <PackArt flavour={f} version={shown} alt={`FunSmile ${f.name} toothpaste pump`} priority className="relative h-[380px] w-auto sm:h-[560px]" />
          </div>

          <div>
            <Breadcrumbs
              items={[
                { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
                { name: f.name, path },
              ]}
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge className="text-white" style={{ background: f.deep }}>{c.ui.comingBadge}</Badge>
              {f.notes.map((n) => (
                <Badge key={n} className="bg-white text-ink">{n}</Badge>
              ))}
            </div>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl" style={{ color: f.deep }}>
              {f.name} <span className="block text-3xl text-ink sm:text-4xl">toothpaste</span>
            </h1>
            <p className="mt-3 font-display text-2xl font-medium text-ink-soft sm:text-3xl">{f.tagline}</p>
            <p className="mt-5 max-w-lg text-lg text-ink-muted">{f.description}</p>
            {f.body.map((p) => (
              <p key={p} className="mt-4 max-w-lg text-lg text-ink-muted">{p}</p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="#waitlist" variant="candy" className="w-full sm:w-auto">{c.ui.notifyLong}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{c.ui.versionsTitle}</h2>
            <div className={`mt-6 grid gap-4 ${versions.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {versions.map((v) => (
                <article key={v.id} className="rounded-[2rem] bg-white p-6 shadow-[0_2px_0_0_var(--color-line)]">
                  <h3 className="font-display text-2xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-ink-muted">{v.blurb}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {v.points.map((p) => (
                      <li key={p} className="rounded-full px-3 py-1 font-display text-sm font-semibold text-white" style={{ background: f.deep }}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_2px_0_0_var(--color-line)]">
            <h2 className="font-display text-xl font-semibold">{c.ui.factsTitle}</h2>
            <dl className="mt-4 divide-y divide-line">
              {[
                [labels.version, versions.map((v) => v.label).join(", ")],
                [labels.active, versions.map((v) => v.active).join(" / ")],
                [labels.format, c.flavourPage.format],
                [labels.net, NET_QUANTITY],
                // Add labels.price here once the price is confirmed.
                [labels.launch, String(LAUNCH_YEAR)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="font-semibold text-ink-muted">{k}</dt>
                  <dd className="text-right font-display font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{c.flavourPage.moreTitle}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={flavourPath(market, o.slug)} className="flex items-center gap-5 rounded-[2rem] p-5 transition hover:-translate-y-1" style={{ background: o.soft }}>
                  <PackArt flavour={o} version={shown} alt="" className="h-36 w-auto shrink-0 -rotate-6" />
                  <span>
                    <span className="block font-display text-2xl font-semibold" style={{ color: o.deep }}>{o.name}</span>
                    <span className="mt-1 block text-ink-muted">{o.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={versions.map((v) => productLd(market, f, v, path, f.art[v.id]))} />
      <WaitlistSection market={market} />
    </>
  );
}

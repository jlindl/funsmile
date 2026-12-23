import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaitlistPopup from "@/components/WaitlistPopup";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/seo/JsonLd";
import MarketBanner from "@/components/seo/MarketBanner";
import Analytics from "@/components/seo/Analytics";
import { fredoka, nunito } from "@/lib/fonts";
import { getContent } from "@/lib/content";
import { marketIds, markets, type MarketId } from "@/lib/markets";
import { defaultVersion, getFlavours } from "@/lib/products";
import { hasPage, pagePath, waitlistHref } from "@/lib/routes";
import { organizationLd, websiteLd } from "@/lib/seo";

/**
 * The whole document for one market: <html lang>, header, footer, structured data,
 * analytics and the country banner. Each market's root layout renders this and nothing else,
 * so page designs (including the hero) can change without touching any SEO plumbing.
 */
export default function SiteShell({ market, children }: { market: MarketId; children: React.ReactNode }) {
  const c = getContent(market);
  const nav = c.nav.filter((n) => hasPage(market, n.key)).map((n) => ({ href: pagePath(market, n.key), label: n.label }));
  const others = marketIds
    .filter((id) => id !== market)
    .map((id) => ({ id, name: markets[id].name, lang: markets[id].lang, home: pagePath(id, "home"), countries: markets[id].countries }));

  return (
    <html lang={markets[market].lang} className={`${fredoka.variable} ${nunito.variable}`}>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout: this is the document head */}
      <head>
        {/* With JavaScript off, show everything the entrance animations would otherwise fade in. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          {c.ui.skip}
        </a>
        <MarketBanner others={others} />
        <SmoothScroll />
        <Header homeHref={pagePath(market, "home")} waitlistHref={waitlistHref(market)} nav={nav} ui={c.ui} />
        <main id="main">{children}</main>
        <Footer market={market} />
        <WaitlistPopup
          market={market}
          skipPath={hasPage(market, "waitlist") ? pagePath(market, "waitlist") : undefined}
          form={c.waitlist}
          popup={c.popup}
          packs={getFlavours(market).flatMap((f) => f.art[defaultVersion(market)] ?? [])}
        />
        <JsonLd data={[organizationLd(), websiteLd(market)]} />
        <Analytics gaId={process.env.NEXT_PUBLIC_GA_ID} text={c.ui.cookieText} accept={c.ui.cookieAccept} decline={c.ui.cookieDecline} />
        <VercelAnalytics />
      </body>
    </html>
  );
}

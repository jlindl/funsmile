import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import Wave from "@/components/ui/Wave";
import Bubbles from "@/components/ui/Bubbles";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { getFlavours } from "@/lib/products";
import { flavourPath, hasPage, pagePath, waitlistHref } from "@/lib/routes";
import { getPosts } from "@/lib/blog";
import { BRAND, CONTACT_EMAIL, LAB_REPORTS_READY } from "@/lib/site";

export default function Footer({ market }: { market: MarketId }) {
  const c = getContent(market);
  const learn = c.footerLearn.filter((l) => hasPage(market, l.key)).map((l) => ({ href: pagePath(market, l.key), label: l.label }));
  // The blog and lab tests links only appear once there is something real behind them.
  if (getPosts(market).length) learn.push({ href: pagePath(market, "blog"), label: c.blog.eyebrow });
  if (LAB_REPORTS_READY && c.pages.labTests) learn.push({ href: pagePath(market, "labTests"), label: c.pages.labTests.h1 });

  return (
    <footer className="relative text-white">
      <Wave fill="var(--color-berry-deep)" />
      <div className="relative overflow-hidden bg-berry-deep">
        <Bubbles count={6} className="hidden opacity-40 sm:block" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 pb-12 pt-6 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12 md:pb-14 md:pt-8">
          <div className="col-span-2 md:col-span-1">
            <Logo tone="light" className="w-44" />
            <p className="mt-7 max-w-xs text-white/75">{c.ui.footerBlurb}</p>
            <Link
              href={waitlistHref(market)}
              className="mt-6 inline-flex rounded-full bg-candy px-6 py-3 font-display font-semibold text-white shadow-[0_5px_0_0_var(--color-candy-deep)] transition hover:translate-y-1 hover:shadow-[0_1px_0_0_var(--color-candy-deep)]"
            >
              {c.ui.notifyLong}
            </Link>
            <p className="mt-6">
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/80 underline-offset-2 transition hover:text-white hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <FooterCol title={c.ui.footerFlavoursTitle} links={getFlavours(market).map((f) => ({ href: flavourPath(market, f.slug), label: f.name }))} />
          <FooterCol title={c.ui.footerLearnTitle} links={learn} />
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-display text-lg font-semibold text-sky">{c.ui.footerFactsTitle}</h2>
            <ul className="mt-4 space-y-3 text-white/80">
              {c.ui.footerFacts.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              © {new Date().getFullYear()} {BRAND}. {c.ui.footerLegal}
            </p>
            <div className="flex items-center gap-5">
              <p>
                Website by{" "}
                <a href="https://www.integrate-tech.co.uk/web-design" className="underline-offset-2 hover:text-white hover:underline">
                  Integrate
                </a>
              </p>
              <a href="#main" className="hover:text-white">{c.ui.backToTop} ↑</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-sky">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/80 transition hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

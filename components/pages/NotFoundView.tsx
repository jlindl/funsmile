import Button from "@/components/ui/Button";
import { getContent } from "@/lib/content";
import type { MarketId } from "@/lib/markets";
import { pagePath } from "@/lib/routes";

export default function NotFoundView({ market }: { market: MarketId }) {
  const ui = getContent(market).ui;
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8 sm:py-32">
      <h1 className="font-display text-5xl font-semibold tracking-tight">{ui.notFoundTitle}</h1>
      <p className="mt-5 text-lg text-ink-muted">{ui.notFoundBody}</p>
      <div className="mt-8 flex justify-center">
        <Button href={pagePath(market, "home")}>{ui.notFoundCta}</Button>
      </div>
    </section>
  );
}

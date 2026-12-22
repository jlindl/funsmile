"use client";

import { useEffect, useState } from "react";

type Target = { id: string; name: string; lang: string; home: string; countries: string[] };

const KEY = "fs-market-banner";

/**
 * Suggests the visitor's own market, never redirects. The country comes from Vercel's
 * x-vercel-ip-country header via /api/geo. Rendered in the browser only, so it is never
 * part of the HTML search engines read, and it can be dismissed for good.
 */
export default function MarketBanner({ others }: { others: Target[] }) {
  const [target, setTarget] = useState<(Target & { href: string }) | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    let live = true;
    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { country?: string | null } | null) => {
        const match = others.find((o) => d?.country && o.countries.includes(d.country));
        if (!live || !match) return;
        // Prefer this page's own hreflang counterpart; fall back to the other market's homepage.
        const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${match.lang}"]`);
        setTarget({ ...match, href: alt ? new URL(alt.href).pathname : match.home });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [others]);

  if (!target) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setTarget(null);
  };

  return (
    <div role="region" aria-label="Country suggestion" className="relative z-[60] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white">
      <span>
        Visiting from the {target.name}?{" "}
        <a href={target.href} onClick={dismiss} className="underline underline-offset-4">
          Go to the {target.name} site
        </a>
      </span>
      <button type="button" onClick={dismiss} className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25">
        Stay here
      </button>
    </div>
  );
}

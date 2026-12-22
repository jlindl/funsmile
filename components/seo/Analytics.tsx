"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "fs-analytics-consent";

type Props = { gaId?: string; text: string; accept: string; decline: string };

/**
 * GA4, loaded only after the visitor says yes (UK PECR / GDPR). The ID comes from
 * NEXT_PUBLIC_GA_ID; with no ID nothing renders. Vercel Analytics is cookieless and
 * is loaded separately in the site shell.
 */
export default function Analytics({ gaId, text, accept, decline }: Props) {
  const [choice, setChoice] = useState<"yes" | "no" | "ask" | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    setChoice(stored === "yes" || stored === "no" ? stored : "ask");
  }, []);

  if (!gaId || !choice) return null;

  const decide = (v: "yes" | "no") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setChoice(v);
  };

  if (choice === "yes") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
        </Script>
      </>
    );
  }
  if (choice === "no") return null;

  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-xl flex-col gap-3 rounded-[1.5rem] bg-white p-4 text-sm text-ink shadow-[0_10px_40px_-10px_rgba(30,27,75,0.45)] ring-1 ring-line sm:flex-row sm:items-center">
      <p className="flex-1">{text}</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => decide("no")} className="rounded-full px-4 py-2 font-display font-semibold ring-1 ring-line hover:bg-mist">
          {decline}
        </button>
        <button type="button" onClick={() => decide("yes")} className="rounded-full bg-berry px-4 py-2 font-display font-semibold text-white">
          {accept}
        </button>
      </div>
    </div>
  );
}

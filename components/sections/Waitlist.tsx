"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Bubbles from "@/components/ui/Bubbles";
import Icon from "@/components/ui/Icon";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Status = "idle" | "sending" | "done" | "error";

export type WaitlistProps = {
  /** Market id, saved with every sign-up. */
  market: string;
  flavours: { slug: string; short: string; colour: string }[];
  copy: {
    eyebrow: string;
    title: string;
    sub: string;
    legend: string;
    emailLabel: string;
    button: string;
    sending: string;
    doneTitle: string;
    doneBody: string;
    error: string;
    consent: string;
    share?: string;
    shareCopied?: string;
  };
};

/** Set once someone has joined, so the pop-up never asks them again. */
export const JOINED_KEY = "fs-joined";

/** Page the visitor signed up on, plus where they came from, e.g. "/waitlist (tiktok)". Not kept as ?src= because HQ drops query strings. */
function pageWithSource(place?: string) {
  const q = new URLSearchParams(window.location.search);
  const src = (q.get("src") ?? q.get("utm_source") ?? "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  const notes = [src, place].filter(Boolean).join(", ");
  return window.location.pathname + (notes ? ` (${notes})` : "");
}

/** The sign-up form itself. Used by the section below and by the /waitlist page. */
export function WaitlistForm({ market, flavours, copy, className = "mt-10", shareUrl, place, emailOnly, onJoined }: WaitlistProps & { onJoined?: () => void; className?: string; shareUrl?: string; /** Saved with the sign-up, e.g. "popup". */ place?: string; emailOnly?: boolean }) {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [flavour, setFlavour] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, flavour, market, page: pageWithSource(place) }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) {
        onJoined?.();
        try {
          localStorage.setItem(JOINED_KEY, "1");
        } catch {}
      }
      // Counted in GA4 only when the visitor accepted cookies (gtag is not on the page otherwise). No email is sent.
      if (res.ok) window.gtag?.("event", "generate_lead", { market, flavour: flavour ?? "none" });
    } catch {
      setStatus("error");
    }
  };

  return status === "done" ? (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 240, damping: 14 }}
      className={`${className} flex flex-wrap items-center gap-4 rounded-[2rem] bg-white p-6 text-ink`}
    >
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-candy text-white">
        <Icon name="smile" className="h-8 w-8" />
        <BubbleBurst />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-2xl font-semibold">{copy.doneTitle}</p>
        <p className="mt-1 text-ink-muted">{copy.doneBody}</p>
      </div>
      {shareUrl && copy.share && <ShareButton url={shareUrl} label={copy.share} copied={copy.shareCopied ?? copy.share} />}
    </motion.div>
  ) : (
    <form onSubmit={submit} className={className}>
      <input type="hidden" name="market" value={market} />
      {!emailOnly && <fieldset>
        <legend className="font-display text-lg font-semibold">{copy.legend}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {flavours.map((f) => {
            const on = flavour === f.slug;
            return (
              <button
                type="button"
                key={f.slug}
                aria-pressed={on}
                onClick={() => setFlavour(on ? null : f.slug)}
                className={`flex min-h-11 items-center gap-2 rounded-full py-1.5 pl-2 pr-4 font-display font-semibold transition ${on ? "bg-white text-ink" : "bg-white/20 text-white ring-1 ring-white/50 hover:bg-white/30"}`}
              >
                <span className="h-5 w-5 rounded-full ring-2 ring-white" style={{ background: f.colour }} aria-hidden />
                {f.short}
              </button>
            );
          })}
        </div>
      </fieldset>}
      <div className={`${emailOnly ? "" : "mt-6"} flex flex-col gap-3 rounded-[2rem] bg-white p-2 shadow-[0_10px_30px_-10px_rgba(30,27,75,0.4)] sm:flex-row`}>
        <label htmlFor={emailId} className="sr-only">{copy.emailLabel}</label>
        <input
          id={emailId}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3.5 text-lg text-ink placeholder:text-ink-muted/70 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-candy px-7 py-3.5 font-display text-lg font-semibold text-white shadow-[0_5px_0_0_var(--color-candy-deep)] transition hover:translate-y-1 hover:shadow-[0_1px_0_0_var(--color-candy-deep)] disabled:opacity-60"
        >
          {status === "sending" ? copy.sending : copy.button}
        </button>
      </div>
      <p className="mt-3 px-2 text-sm text-white">{copy.consent}</p>
      {status === "error" && (
        <p role="alert" className="mt-3 font-semibold">
          {copy.error}
        </p>
      )}
    </form>
  );
}

export default function Waitlist(props: WaitlistProps) {
  const { copy } = props;
  return (
    <section id="waitlist" className="scroll-mt-28 px-3 py-12 sm:px-5 sm:py-24">
      <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-candy via-[#b94dd6] to-sky px-5 py-12 sm:rounded-[3rem] sm:px-12 sm:py-24">
        <Bubbles count={8} />

        <div className="relative max-w-xl text-white">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 font-display text-sm font-semibold">
            <Icon name="sparkle" className="h-4 w-4" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[2.6rem] font-semibold leading-[0.98] tracking-tight sm:text-6xl">{copy.title}</h2>
          <p className="mt-5 text-lg text-white/90">{copy.sub}</p>

          <WaitlistForm {...props} />
        </div>
      </div>
    </section>
  );
}

/** Opens the phone's share sheet, or copies the link where there is not one. */
function ShareButton({ url, label, copied }: { url: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ url });
      await navigator.clipboard.writeText(url);
      setDone(true);
    } catch {
      // Share sheet closed, or copying blocked: nothing to do.
    }
  };
  return (
    <button type="button" onClick={share} className="min-h-11 w-full rounded-full bg-berry px-6 py-3 font-display font-semibold text-white transition hover:bg-berry-deep">
      <span aria-live="polite">{done ? copied : label}</span>
    </button>
  );
}

const BURST_COLOURS = ["#ff3d97", "#2ec5f5", "#2346d8", "#19a35a", "#ff3b5c", "#b94dd6"];

/** Celebration: a ring of coloured bubbles popping out from the smile. */
function BubbleBurst() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const dist = 70 + (i % 3) * 28;
        const size = 8 + (i % 4) * 5;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, background: BURST_COLOURS[i % BURST_COLOURS.length] }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: [0, 1.2, 0.9], opacity: [1, 1, 0] }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          />
        );
      })}
    </span>
  );
}

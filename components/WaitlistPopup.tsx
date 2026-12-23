"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { JOINED_KEY, WaitlistForm, type WaitlistProps } from "@/components/sections/Waitlist";

/** Seconds of the visitor actually looking at the site, across pages. 6 to 10 is where the big studies agree. */
const SHOW_AFTER = 8;
/** Days to leave someone alone after they close it. */
const QUIET_DAYS = 14;
const CLOSED_KEY = "fs-popup-closed";

type Props = {
  market: string;
  /** The waitlist page already is the form, so the pop-up stays off it. */
  skipPath?: string;
  form: WaitlistProps["copy"];
  popup: { title: string; body: string; close: string };
  packs: string[];
};

function isQuiet() {
  try {
    if (localStorage.getItem(JOINED_KEY)) return true;
    return Date.now() - Number(localStorage.getItem(CLOSED_KEY) ?? 0) < QUIET_DAYS * 864e5;
  } catch {
    // Storage blocked: closing could not be remembered, so do not show it at all.
    return true;
  }
}

/** True while a pop-up would get in the way: typing, menu open, or the sign-up form already on screen. */
function isBusy() {
  if (document.activeElement?.matches("input, textarea, select")) return true;
  if (document.getElementById("mobile-nav")) return true;
  const r = document.getElementById("waitlist")?.getBoundingClientRect();
  return Boolean(r && r.top < window.innerHeight && r.bottom > 0);
}

export default function WaitlistPopup({ market, skipPath, form, popup, packs }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const seconds = useRef(0);
  const shown = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (path === skipPath) return;
    const timer = setInterval(() => {
      if (shown.current || document.visibilityState !== "visible") return;
      seconds.current += 1;
      if (seconds.current < SHOW_AFTER || isBusy() || isQuiet()) return;
      shown.current = true;
      setOpen(true);
    }, 1000);
    return () => clearInterval(timer);
  }, [path, skipPath]);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    // Focus the heading, not the email box, so phones do not throw the keyboard up.
    heading.current?.focus();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    window.gtag?.("event", "waitlist_popup_shown", { market });
    return () => {
      root.style.overflow = before;
    };
  }, [open, market]);

  if (!open) return null;

  const closed = () => {
    try {
      localStorage.setItem(CLOSED_KEY, String(Date.now()));
    } catch {}
    setOpen(false);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="popup-title"
      data-lenis-prevent
      onClose={closed}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="mx-auto mb-3 mt-auto w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-[2rem] bg-transparent p-0 text-white shadow-[0_30px_80px_-20px_rgba(30,27,75,0.7)] backdrop:bg-ink/55 sm:my-auto"
    >
      <div className="relative bg-gradient-to-br from-candy-deep via-[#9a35b8] to-berry p-6 sm:grid sm:grid-cols-[1.5fr_1fr] sm:items-center sm:gap-6 sm:p-10">
        <div>
          <h2 id="popup-title" ref={heading} tabIndex={-1} className="pr-12 font-display text-4xl font-semibold leading-none tracking-tight outline-none sm:pr-0 sm:text-5xl">
            {popup.title}
          </h2>
          <p className="mt-3 text-lg text-white/90">{popup.body}</p>
          <WaitlistForm market={market} flavours={[]} copy={form} className="mt-5" place="popup" emailOnly onJoined={() => setJoined(true)} />
          {!joined && <button type="button" onClick={() => dialog.current?.close()} className="mt-2 min-h-11 px-2 font-display font-semibold underline decoration-white/60 underline-offset-4">
            {popup.close}
          </button>}
        </div>
        <div aria-hidden className="hidden justify-center sm:flex">
          {packs.map((src, i) => (
            <Image key={src} src={src} alt="" width={452} height={2100} className={`h-72 w-auto drop-shadow-[0_18px_18px_rgba(30,27,75,0.35)] ${["-rotate-12 translate-x-4", "relative z-10", "rotate-12 -translate-x-4"][i % 3]}`} />
          ))}
        </div>
        <button type="button" aria-label={popup.close} onClick={() => dialog.current?.close()} className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/20 transition hover:bg-white/35">
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M6 6 18 18M18 6 6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}

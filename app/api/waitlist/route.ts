import { NextResponse } from "next/server";
import { isMarketId } from "@/lib/markets";
import { flavourBases } from "@/lib/products";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Launch list sign-ups.
 *
 * Where sign-ups go: if WAITLIST_WEBHOOK_URL is set, each one is POSTed there as JSON
 * ({ brand, email, flavour, market, page, at }), with WAITLIST_WEBHOOK_SECRET as a Bearer token.
 * In production that is Jakzwite HQ (Funsmile > Launch list). If it is NOT set, the live site
 * says the sign-up failed instead of losing it; local and preview builds only log it.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!isMarketId(body?.market)) {
    return NextResponse.json({ error: "Unknown market." }, { status: 400 });
  }
  const flavour = flavourBases.some((f) => f.slug === body?.flavour) ? (body.flavour as string) : null;
  const page = typeof body?.page === "string" ? body.page.slice(0, 200) : null;
  const entry = { brand: "funsmile", email, flavour, market: body.market, page, at: new Date().toISOString() };

  const hook = process.env.WAITLIST_WEBHOOK_URL;
  if (hook) {
    try {
      const secret = process.env.WAITLIST_WEBHOOK_SECRET;
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) },
        body: JSON.stringify(entry),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    } catch (err) {
      console.error("[waitlist] webhook failed", err);
      return NextResponse.json({ error: "Could not save your sign-up. Please try again." }, { status: 502 });
    }
  } else if (process.env.VERCEL_ENV === "production") {
    console.error("[waitlist] WAITLIST_WEBHOOK_URL is not set");
    return NextResponse.json({ error: "Could not save your sign-up. Please try again." }, { status: 502 });
  } else {
    console.log("[waitlist]", entry);
  }
  return NextResponse.json({ ok: true });
}

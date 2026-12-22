import { NextResponse } from "next/server";
import { isMarketId } from "@/lib/markets";
import { flavourBases } from "@/lib/products";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Launch list sign-ups.
 *
 * Where sign-ups go: if WAITLIST_WEBHOOK_URL is set, each one is POSTed there as JSON
 * ({ email, flavour, market, page, at }). Point it at the mailing list provider, Jakzwite HQ
 * or an automation tool. If it is NOT set, sign-ups are only written to the server log,
 * which Vercel keeps for a short time. Set the env var before driving traffic to the form.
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
  const entry = { email, flavour, market: body.market, page, at: new Date().toISOString() };

  const hook = process.env.WAITLIST_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    } catch (err) {
      console.error("[waitlist] webhook failed", err);
      return NextResponse.json({ error: "Could not save your sign-up. Please try again." }, { status: 502 });
    }
  } else {
    console.log("[waitlist]", entry);
  }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Country of the visitor, from Vercel's edge header. Used only by the market banner. Null off Vercel. */
export function GET(req: Request) {
  const country = req.headers.get("x-vercel-ip-country");
  return NextResponse.json({ country: country || null }, { headers: { "Cache-Control": "private, no-store" } });
}

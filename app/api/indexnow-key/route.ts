export const dynamic = "force-dynamic";

/** Serves the IndexNow key file (see the rewrite in next.config.ts). 404 unless the key matches INDEXNOW_KEY. */
export function GET(req: Request) {
  const key = process.env.INDEXNOW_KEY;
  const asked = new URL(req.url).searchParams.get("key");
  if (!key || asked !== key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

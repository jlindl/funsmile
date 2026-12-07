#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex and others) which URLs changed.
 *
 *   INDEXNOW_KEY=<key> node scripts/indexnow.mjs --all            every URL in both sitemaps (run once at launch)
 *   INDEXNOW_KEY=<key> node scripts/indexnow.mjs <url> [<url>...] just these URLs
 *
 * The same key must be set as INDEXNOW_KEY in Vercel so https://funsmilelab.com/<key>.txt answers.
 * Only submit URLs that are live and have really changed.
 */
const HOST = "funsmilelab.com";
const SITEMAPS = [`https://${HOST}/sitemap.xml`, `https://${HOST}/us/sitemap.xml`];

const key = process.env.INDEXNOW_KEY;
if (!key || !/^[a-f0-9]{32}$/.test(key)) {
  console.error("Set INDEXNOW_KEY to the 32 character hex key.");
  process.exit(1);
}

const args = process.argv.slice(2);
let urls = args.filter((a) => a.startsWith("https://"));
if (args.includes("--all")) {
  for (const s of SITEMAPS) {
    const xml = await (await fetch(s)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
}
urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
if (!urls.length) {
  console.error("No URLs to submit. Pass --all or one or more https://funsmilelab.com/... URLs.");
  process.exit(1);
}

const keyCheck = await fetch(`https://${HOST}/${key}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  console.error(`Key file https://${HOST}/<key>.txt is not live. Set INDEXNOW_KEY in Vercel and redeploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URL(s), status ${res.status}`);
process.exit(res.ok ? 0 : 1);

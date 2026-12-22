#!/usr/bin/env node
/**
 * Built-output check. Run after `next build` (use VERCEL_ENV=production so pages are indexable):
 *   npm run check:seo
 *
 * Reads the prerendered HTML in .next/server/app and verifies, per page:
 *   - claims rules on the HTML exactly as served (US pages: no fluoride version, see claims-rules.mjs)
 *   - one <h1>, a title, a meta description
 *   - self-referencing canonical
 *   - hreflang: includes itself, has x-default pointing at the UK page, and every target links back
 *   - JSON-LD parses; Organization and WebSite on every page; Product never has offers or ratings
 *   - sitemaps list exactly the indexable pages
 * This is also the JavaScript-off check: it only ever sees the HTML, no scripts are run.
 */
import fs from "node:fs";
import path from "node:path";
import { findViolations, FLUORIDE_FREE_ONLY_MARKETS } from "./claims-rules.mjs";

const SITE = "https://funsmilelab.com";
const appDir = path.join(process.cwd(), ".next", "server", "app");
if (!fs.existsSync(appDir)) {
  console.error("No build found. Run `next build` first.");
  process.exit(1);
}

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const pages = new Map(); // url path -> html
for (const file of walk(appDir).filter((f) => f.endsWith(".html"))) {
  let p = "/" + path.relative(appDir, file).replace(/\\/g, "/").replace(/\.html$/, "");
  if (p === "/index") p = "/";
  if (p.startsWith("/_")) continue;
  pages.set(p, fs.readFileSync(file, "utf8"));
}

const problems = [];
const bad = (p, msg) => problems.push(`${p}  ${msg}`);
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const toPath = (url) => (url.replace(SITE, "") || "/").replace(/(.)\/$/, "$1");

const info = new Map();
let placeholders = 0;
for (const [p, html] of pages) {
  const market = p === "/us" || p.startsWith("/us/") ? "us" : "uk";
  const head = html.slice(0, html.indexOf("</head>"));
  const linkTags = head.match(/<link[^>]+>/g) ?? [];
  const metaTags = head.match(/<meta[^>]+>/g) ?? [];
  const robots = attr(metaTags.find((t) => /name="robots"/.test(t)) ?? "", "content") ?? "";
  const noindex = /noindex/.test(robots);
  const canonical = attr(linkTags.find((t) => /rel="canonical"/.test(t)) ?? "", "href");
  const alternates = Object.fromEntries(linkTags.filter((t) => /rel="alternate"/.test(t) && /hrefLang=/i.test(t)).map((t) => [t.match(/hrefLang="([^"]+)"/i)[1], attr(t, "href")]));
  info.set(p, { market, noindex, canonical, alternates });

  // What a visitor or crawler reads: tags stripped, scripts dropped except JSON-LD (checked below).
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, "\n"));
  const attrs = decode((html.match(/(?:content|alt|aria-label|title)="[^"]*"/g) ?? []).join("\n"));
  const links = (html.replace(/<script[\s\S]*?<\/script>/g, " ").match(/<a [^>]*href="[^"]*"/g) ?? []).join("\n");
  const fluorideFreeOnly = FLUORIDE_FREE_ONLY_MARKETS.includes(market);
  const all = [visible, attrs, ld.join("\n"), fluorideFreeOnly ? links : ""].join("\n");
  const seen = new Set();
  for (const v of findViolations(all, { fluorideFreeOnly })) {
    const key = v.why + v.text;
    if (!seen.has(key)) bad(p, `claims: ${v.why}: "${v.text}"`);
    seen.add(key);
  }
  const found = (visible.match(/\[PLACEHOLDER\]/g) ?? []).length;
  placeholders += found;
  if (found) bad(p, "visible [PLACEHOLDER] text");

  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad(p, `expected one <h1>, found ${(html.match(/<h1[\s>]/g) ?? []).length}`);
  if (!/<title>[^<]{10,}<\/title>/.test(head)) bad(p, "missing <title>");
  const desc = attr(metaTags.find((t) => /name="description"/.test(t)) ?? "", "content");
  if (!desc) bad(p, "missing meta description");
  else if (decode(desc).length > 165) bad(p, `meta description is ${decode(desc).length} characters (keep under 165)`);
  if (!metaTags.some((t) => /property="og:image"/.test(t))) bad(p, "missing og:image");
  if (!canonical) bad(p, "missing canonical");
  else if (toPath(canonical) !== p) bad(p, `canonical points elsewhere: ${canonical}`);
  if (!html.includes(`lang="${market === "us" ? "en-US" : "en-GB"}"`)) bad(p, "wrong <html lang>");

  const types = [];
  for (const raw of ld) {
    try {
      const data = JSON.parse(raw);
      for (const node of data["@graph"] ?? [data]) {
        types.push(node["@type"]);
        if (node["@type"] === "Product" && (node.offers || node.aggregateRating || node.review)) bad(p, "Product JSON-LD must not carry offers, ratings or reviews");
      }
    } catch {
      bad(p, "JSON-LD does not parse");
    }
  }
  for (const need of ["Organization", "WebSite"]) if (!types.includes(need)) bad(p, `missing ${need} JSON-LD`);
  if (/\/flavou?rs\//.test(p) && !types.includes("Product")) bad(p, "flavour page without Product JSON-LD");
  if (/\/faq$/.test(p) && !types.includes("FAQPage")) bad(p, "FAQ page without FAQPage JSON-LD");
  if (p !== "/" && p !== "/us" && !types.includes("BreadcrumbList")) bad(p, "missing BreadcrumbList JSON-LD");
  if (/\/blog\/.+/.test(p) && !types.includes("BlogPosting")) bad(p, "post without BlogPosting JSON-LD");
}

// hreflang reciprocity
let hreflangSets = 0;
for (const [p, i] of info) {
  const langs = Object.keys(i.alternates);
  if (!langs.length) continue;
  hreflangSets++;
  if (i.noindex) bad(p, "noindex page should not carry hreflang");
  const self = i.market === "us" ? "en-US" : "en-GB";
  if (toPath(i.alternates[self] ?? "") !== p) bad(p, `hreflang ${self} does not point at this page`);
  if (!i.alternates["x-default"]) bad(p, "hreflang set has no x-default");
  else if (i.alternates["x-default"] !== i.alternates["en-GB"]) bad(p, "x-default should be the UK (root) page");
  for (const [lang, url] of Object.entries(i.alternates)) {
    const target = info.get(toPath(url));
    if (!target) bad(p, `hreflang ${lang} points at a page that was not built: ${url}`);
    else if (JSON.stringify(target.alternates) !== JSON.stringify(i.alternates)) bad(p, `hreflang is not reciprocal with ${url}`);
    else if (target.noindex) bad(p, `hreflang ${lang} points at a noindex page`);
  }
}

// sitemaps
const sitemapUrls = new Set();
for (const f of ["sitemap.xml.body", "us/sitemap.xml.body"]) {
  const file = path.join(appDir, f);
  if (!fs.existsSync(file)) bad("/" + f.replace(".body", ""), "sitemap was not built");
  else for (const m of fs.readFileSync(file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) sitemapUrls.add(toPath(m[1]));
}
for (const [p, i] of info) {
  if (!i.noindex && !sitemapUrls.has(p)) bad(p, "indexable page missing from the sitemaps");
  if (i.noindex && sitemapUrls.has(p)) bad(p, "noindex page listed in a sitemap");
}
for (const u of sitemapUrls) if (!info.has(u)) bad(u, "sitemap lists a URL that was not built");

const us = [...info.values()].filter((i) => i.market === "us").length;
console.log(`Checked ${pages.size} pages (${pages.size - us} UK, ${us} US), ${hreflangSets} pages with hreflang, ${sitemapUrls.size} sitemap URLs, ${[...info.values()].filter((i) => i.noindex).length} noindex.`);
console.log(`[PLACEHOLDER] markers visible on built pages: ${placeholders}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n` + problems.map((x) => "  " + x).join("\n"));
  process.exit(1);
}
console.log("SEO check passed.");

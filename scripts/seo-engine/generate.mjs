#!/usr/bin/env node
/**
 * Content engine: writes the next planned blog post for one market as an MDX file.
 *
 *   node scripts/seo-engine/generate.mjs --market uk
 *   node scripts/seo-engine/generate.mjs --market us --dry-run   (print, write nothing)
 *
 * What it does:
 *   1. Reads content/blog/plan.json and picks the first topic for the market with no post yet.
 *   2. Pace rule: stops if that market published a post in the last 7 days. One post a week, per market.
 *   3. Asks Claude for the article, with the market's facts and the claims rules in the prompt.
 *   4. Rejects the draft if it breaks the claims rules (scripts/claims-rules.mjs) or is not plain
 *      markdown, feeds the problems back once, and fails the run if the second draft also fails.
 *   5. Writes content/blog/<market>/<slug>.mdx dated today.
 *
 * It never commits. The workflow (.github/workflows/seo-generate.yml) builds, re-checks and
 * then publishes according to PUBLISH_MODE. Needs ANTHROPIC_API_KEY.
 */
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { findViolations, FLUORIDE_FREE_ONLY_MARKETS } from "../claims-rules.mjs";

const args = process.argv.slice(2);
const market = args[args.indexOf("--market") + 1];
const dryRun = args.includes("--dry-run");
const MODEL = process.env.SEO_ENGINE_MODEL || "claude-opus-5-5";
const PACE_DAYS = 7;

const MARKETS = {
  uk: {
    language: "British English (en-GB): flavour, colour, sulphate",
    base: "",
    facts: [
      "FunSmile is a flavoured toothpaste for all ages in a 60ml pump (net quantity 60g | 2.1 oz), launching in 2027. It is not on sale yet.",
      "Flavours: Blue Raspberry, Strawberry Smile, Watermelon Wave.",
      "Two versions in the UK: one with 1450ppm fluoride, one fluoride free with 3% nano-hydroxyapatite.",
      "Both versions are sugar free, SLS free and vegan.",
    ],
    links: ["/fluoride-free-toothpaste", "/fluoride-toothpaste", "/flavoured-toothpaste-for-adults", "/non-mint-toothpaste", "/kids-flavoured-toothpaste", "/faq", "/flavours/blue-raspberry", "/flavours/strawberry-smile", "/flavours/watermelon-wave"],
  },
  us: {
    language: "American English (en-US): flavor, color, sulfate",
    base: "/us",
    facts: [
      "FunSmile is a flavored toothpaste for all ages in a 60ml pump (net quantity 60g | 2.1 oz), launching in 2027. It is not on sale yet.",
      "Flavors: Blue Raspberry, Strawberry Smile, Watermelon Wave.",
      "One formula in the US: fluoride free with 3% nano-hydroxyapatite.",
      "It is sugar free, SLS free and vegan.",
    ],
    links: ["/us/hydroxyapatite-toothpaste", "/us/flavored-toothpaste-for-adults", "/us/non-mint-toothpaste", "/us/kids-fluoride-free-toothpaste", "/us/faq", "/us/flavors/blue-raspberry", "/us/flavors/strawberry-smile", "/us/flavors/watermelon-wave"],
  },
};

if (!MARKETS[market]) {
  console.error(`Usage: generate.mjs --market <${Object.keys(MARKETS).join("|")}> [--dry-run]`);
  process.exit(1);
}
const cfg = MARKETS[market];
const fluorideFreeOnly = FLUORIDE_FREE_ONLY_MARKETS.includes(market);
const dir = path.join("content", "blog", market);
fs.mkdirSync(dir, { recursive: true });

// --- pick the topic -------------------------------------------------------
const plan = JSON.parse(fs.readFileSync(path.join("content", "blog", "plan.json"), "utf8"))[market] ?? [];
const existing = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));
const topic = plan.find((t) => !existing.includes(`${t.slug}.mdx`));
if (!topic) {
  console.log(`[${market}] Every planned topic has a post. Add topics to content/blog/plan.json.`);
  process.exit(0);
}

// --- pace rule ------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const dates = existing.map((f) => fs.readFileSync(path.join(dir, f), "utf8").match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1]).filter(Boolean).sort();
const last = dates.at(-1);
if (last && (Date.parse(today) - Date.parse(last)) / 864e5 < PACE_DAYS) {
  console.log(`[${market}] Last post is dated ${last}. Pace rule: one post every ${PACE_DAYS} days. Nothing written.`);
  process.exit(0);
}

// --- prompt ---------------------------------------------------------------
const system = `You write blog articles for FunSmile, a toothpaste brand. Market: ${market.toUpperCase()}. Write in ${cfg.language}.

Facts you may state about FunSmile (state nothing else about the product):
${cfg.facts.map((f) => `- ${f}`).join("\n")}

Rules that cannot be broken:
- FunSmile makes no health or performance claims. Never say or imply that FunSmile or any ingredient whitens, prevents or treats anything, protects, strengthens, repairs or rebuilds teeth. Do not use these words at all: whitening, cavity, cavities, decay, remineralise, remineralize, enamel, best, guaranteed, lab tested, clinically proven, dentist recommended.
- No invented facts: no prices, dates, reviews, ratings, statistics, study results, quotes or customer stories. If a general fact needs a source you cannot name with certainty, leave the fact out.
- Never mention Amazon or any retailer.
${fluorideFreeOnly ? '- This market only has the fluoride free product. The word "fluoride" may appear only inside the phrase "fluoride free". Never mention fluoride toothpaste, fluoride amounts or ppm, and never compare with them.\n' : ""}- Explain, describe and help the reader choose. For anything about suitability or health, tell the reader to ask their dentist.
- Do not use en dashes or em dashes. Use commas, colons or full stops.

Format:
- Plain markdown only. No HTML, no JSX, no curly braces, no angle brackets, no images, no frontmatter, no H1 (the page adds the title).
- Start with a two or three sentence answer to the question in the title, then H2 sections (## ) with short paragraphs. Bulleted lists are fine where they help. No tables.
- 700 to 1100 words. Mention FunSmile at most twice, where it is useful.
- Include two or three internal links as markdown links, chosen only from: ${cfg.links.join(", ")}
- End with a short section that points to the launch list at ${cfg.base || "/"}#waitlist.

Reply with the article markdown only.`;

const brief = `Title: ${topic.title}
Target search term: ${topic.keyword}
Angle: ${topic.angle}`;

// --- generate, check, retry once -------------------------------------------
const client = new Anthropic();
const messages = [{ role: "user", content: brief }];
let body = "";
let problems = [];

for (let attempt = 1; attempt <= 2; attempt++) {
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    messages,
  });
  const message = await stream.finalMessage();
  if (message.stop_reason === "refusal") {
    console.error(`[${market}] The model declined to write "${topic.title}".`);
    process.exit(1);
  }
  if (message.stop_reason === "max_tokens") {
    console.error(`[${market}] The draft was cut off at max_tokens.`);
    process.exit(1);
  }
  body = message.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();

  problems = findViolations(body, { fluorideFreeOnly }).map((v) => `line ${v.line}: ${v.why}: "${v.text}"`);
  if (/[<>{}]/.test(body.replace(/```[\s\S]*?```/g, ""))) problems.push("contains < > { or }: plain markdown only");
  if (/^\s*\|.*\|\s*$/m.test(body)) problems.push("contains a table: use a list instead");
  if (/^#\s/m.test(body)) problems.push("contains an H1: start sections at ##");
  if (/^(import|export)\s/m.test(body)) problems.push("contains import/export lines");
  const words = body.split(/\s+/).length;
  if (words < 500) problems.push(`only ${words} words`);
  const badLinks = [...body.matchAll(/\]\((\/[^)#\s]*)/g)].map((m) => m[1]).filter((l) => !cfg.links.includes(l) && l !== (cfg.base || "/"));
  if (badLinks.length) problems.push(`links to pages that do not exist: ${badLinks.join(", ")}`);

  if (!problems.length) break;
  console.log(`[${market}] Draft ${attempt} rejected:\n  ${problems.join("\n  ")}`);
  messages.push({ role: "assistant", content: body }, { role: "user", content: `That draft breaks the rules. Fix every item and send the whole article again:\n${problems.join("\n")}` });
}
if (problems.length) {
  console.error(`[${market}] Two drafts failed the checks. Nothing written.`);
  process.exit(1);
}

const yaml = (s) => JSON.stringify(s);
const file = path.join(dir, `${topic.slug}.mdx`);
const mdx = `---\ntitle: ${yaml(topic.title)}\ndescription: ${yaml(topic.description)}\ndate: ${today}\nkeyword: ${yaml(topic.keyword)}\n---\n\n${body}\n`;

if (dryRun) {
  console.log(mdx);
} else {
  fs.writeFileSync(file, mdx);
  console.log(`[${market}] Wrote ${file}`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `file=${file}\nurl=https://funsmilelab.com${cfg.base}/blog/${topic.slug}\ntitle=${topic.title}\n`);
}

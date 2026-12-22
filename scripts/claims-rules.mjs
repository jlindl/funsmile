/**
 * The claims rules as code. Used by check-claims (source text), check-seo (built HTML)
 * and the content engine (generated posts). Keep in step with docs/seo/README.md.
 */

/** U+2013 and U+2014, built from char codes so this file passes its own scan. */
export const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);

/** Never allowed anywhere, in any market. */
export const BANNED_EVERYWHERE = [
  { re: /whiten/i, why: "whitening claim" },
  { re: /anti-?cavit|cavit(y|ies)|tooth decay/i, why: "anticavity claim" },
  { re: /reminerali[sz]/i, why: "remineralising claim" },
  { re: /enamel/i, why: "enamel claim" },
  { re: /\bbest\b/i, why: '"best" claim' },
  { re: /\bguarantee/i, why: '"guaranteed" claim' },
  { re: /\bthe only\s+(toothpaste|brand|pump|one)\b/i, why: '"only" claim' },
  { re: /lab[- ]tested|clinically (proven|tested)|dentist (approved|recommended)|certified safe/i, why: "unsupported proof claim (needs published reports)" },
  { re: DASH, why: "en or em dash" },
];

/** Extra rules for markets that do not sell the fluoride version (the US). */
export const BANNED_FLUORIDE_FREE_ONLY = [
  // "fluoride" is fine only as part of "fluoride free" / "fluoride-free".
  { re: /fluoride(?![\s-]free)/i, why: 'mentions fluoride outside the phrase "fluoride free"' },
  { re: /1450|\bppm\b/i, why: "refers to the fluoride version" },
];

/** Returns [{ line, why, text }] for every rule the text breaks. */
export function findViolations(text, { fluorideFreeOnly = false } = {}) {
  const rules = fluorideFreeOnly ? [...BANNED_EVERYWHERE, ...BANNED_FLUORIDE_FREE_ONLY] : BANNED_EVERYWHERE;
  const out = [];
  text.split(/\r?\n/).forEach((line, i) => {
    for (const { re, why } of rules) {
      const m = line.match(re);
      if (m) out.push({ line: i + 1, why, text: line.slice(Math.max(0, m.index - 40), m.index + 60).trim() });
    }
  });
  return out;
}

/** Markets that only sell the fluoride free version. Keep in step with lib/markets.ts. */
export const FLUORIDE_FREE_ONLY_MARKETS = ["us"];

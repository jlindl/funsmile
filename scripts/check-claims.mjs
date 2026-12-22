#!/usr/bin/env node
/**
 * Source check: copy files and blog posts against the claims rules, plus an en/em dash scan
 * of everything we wrote. Run with `npm run check:claims`. Exits 1 on any violation.
 *
 *   node scripts/check-claims.mjs            check everything
 *   node scripts/check-claims.mjs <file>...  check only these files (used by the content engine)
 */
import fs from "node:fs";
import path from "node:path";
import { DASH, findViolations, FLUORIDE_FREE_ONLY_MARKETS } from "./claims-rules.mjs";

const root = process.cwd();
const walk = (dir) =>
  !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const rel = (f) => path.relative(root, f).replace(/\\/g, "/");

// Copy that reaches visitors.
const copyFiles = process.argv.length > 2 ? process.argv.slice(2).map((f) => path.resolve(f)) : [...walk("content"), ...walk("components"), ...walk("app")].map((f) => path.resolve(f)).filter((f) => /\.(ts|tsx|mdx)$/.test(f));
// Everything else we wrote only gets the dash scan.
const dashOnly = process.argv.length > 2 ? [] : [...walk("lib"), ...walk("docs"), ...walk("scripts"), ...walk(".github"), "next.config.ts", ".env.example"].map((f) => path.resolve(f));

let failed = 0;
const report = (file, v) => {
  failed++;
  console.log(`${rel(file)}:${v.line}  ${v.why}\n    ${v.text}`);
};

for (const file of copyFiles) {
  const r = rel(file);
  const market = r.match(/^content\/(?:blog\/)?([a-z]{2})\//)?.[1] ?? r.match(/^app\/([a-z]{2})\//)?.[1];
  const fluorideFreeOnly = FLUORIDE_FREE_ONLY_MARKETS.includes(market);
  let text = fs.readFileSync(file, "utf8");
  // Code comments explain the rules and may name banned words; visitors never see them.
  if (!r.endsWith(".mdx")) text = text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).replace(/(^|\s)\/\/.*$/gm, "$1").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  // UK-only code paths in shared components are allowed to name the fluoride version.
  for (const v of findViolations(text, { fluorideFreeOnly })) report(file, v);
}
for (const file of dashOnly) {
  fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
    if (DASH.test(line)) report(file, { line: i + 1, why: "en or em dash", text: line.trim().slice(0, 100) });
  });
}

console.log(failed ? `\n${failed} problem(s).` : `Claims check passed (${copyFiles.length} copy files, ${dashOnly.length} other files scanned for dashes).`);
process.exit(failed ? 1 : 0);

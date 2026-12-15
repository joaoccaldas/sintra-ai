// Export the three language editions and merge them into dist/:
//   dist/      pt-BR (site root, default and x-default)
//   dist/en/   English
//   dist/es/   Spanish
// Then add <link rel="alternate" hreflang> tags to every page that exists in
// more than one edition. Run after `npm run prebuild` (feeds and generated data).
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync, rmSync, renameSync } from "node:fs";
import { join, relative } from "node:path";

const SITE_ROOT_URL = "https://joaoccaldas.github.io/sintra-ai";
const EDITIONS = [
  { locale: "pt", dir: "dist", prefix: "", hreflang: "pt-BR" },
  { locale: "en", dir: "dist-en", prefix: "/en", hreflang: "en" },
  { locale: "es", dir: "dist-es", prefix: "/es", hreflang: "es" },
];

function run(cmd, args, locale) {
  execFileSync(cmd, args, { stdio: "inherit", env: { ...process.env, PRACA_LOCALE: locale } });
}

for (const e of EDITIONS) {
  console.log(`\n▶ Building ${e.locale} edition → ${e.dir}`);
  rmSync(e.dir, { recursive: true, force: true });
  run("npx", ["next", "build"], e.locale);
  run("node", ["scripts/validate-export.mjs"], e.locale);
}

// Files that only make sense once, at the site root.
const ROOT_ONLY = ["sitemap.xml", "robots.txt", "sw.js", "CNAME", ".nojekyll"];
for (const e of EDITIONS.slice(1)) {
  for (const f of ROOT_ONLY) rmSync(join(e.dir, f), { force: true });
  const target = join("dist", e.locale);
  if (existsSync(target)) throw new Error(`${target} already exists in the pt-BR export: a route named "${e.locale}" would collide with the edition.`);
  renameSync(e.dir, target);
}

// hreflang alternates in <head>, keyed by the page path relative to its edition.
function htmlFiles(dir, skip = []) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) { if (!skip.includes(p)) out.push(...htmlFiles(p)); }
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}
const pages = new Map(); // rel path -> [{edition, file}]
for (const e of EDITIONS) {
  const root = e.locale === "pt" ? "dist" : join("dist", e.locale);
  const skip = e.locale === "pt" ? EDITIONS.slice(1).map((x) => join("dist", x.locale)) : [];
  for (const file of htmlFiles(root, skip)) {
    const rel = relative(root, file);
    if (!pages.has(rel)) pages.set(rel, []);
    pages.get(rel).push({ e, file });
  }
}
const urlFor = (e, rel) => {
  const path = rel === "index.html" ? "/" : "/" + rel.replace(/index\.html$/, "").replace(/\.html$/, "");
  return SITE_ROOT_URL + e.prefix + path;
};
let tagged = 0;
for (const [rel, list] of pages) {
  if (list.length < 2 || rel === "404.html") continue;
  const pt = list.find((x) => x.e.locale === "pt");
  const links = list.map(({ e }) => `<link rel="alternate" hreflang="${e.hreflang}" href="${urlFor(e, rel)}"/>`)
    .concat(pt ? [`<link rel="alternate" hreflang="x-default" href="${urlFor(pt.e, rel)}"/>`] : [])
    .join("");
  for (const { file } of list) {
    const html = readFileSync(file, "utf8");
    if (html.includes('hreflang="x-default"')) continue;
    writeFileSync(file, html.replace("</head>", `${links}</head>`));
    tagged++;
  }
}
console.log(`\n✔ Merged editions into dist/ and added hreflang alternates to ${tagged} pages.`);

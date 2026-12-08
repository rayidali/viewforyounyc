#!/usr/bin/env node
/**
 * SEO smoke test. Fetches the real HTML of every page and fails loudly if
 * something that helps the site rank has been broken.
 *
 *   npm run seo:check                          check the live site
 *   npm run seo:check -- http://localhost:9002 check a local build
 *
 * Run it before and after every change to the site.
 */
import { readFileSync } from "node:fs";

const CANONICAL_ORIGIN = "https://www.viewforyounyc.com";
const base = (process.argv[2] ?? CANONICAL_ORIGIN).replace(/\/$/, "");

// The price lives in one place; everything else must agree with it.
const siteTs = readFileSync(new URL("../src/lib/site.ts", import.meta.url), "utf8");
const price = `$${siteTs.match(/export const PRICE = (\d+)/)?.[1]}`;
const guidesTs = readFileSync(new URL("../src/lib/guides.ts", import.meta.url), "utf8");
const guidePaths = [...guidesTs.matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);

const PAGES = [
  { path: "/", schema: ["WebSite", "LocalBusiness", "Person", "Service", "FAQPage"], mustContain: [price, "Pay someone to view an apartment for you in NYC", "cherry-picked", "@justrayid"] },
  { path: "/reviews", schema: ["LocalBusiness", "BreadcrumbList"], mustContain: ["Client Reviews", "<blockquote"] },
  ...guidePaths.map((path) => ({ path, schema: ["Article", "BreadcrumbList"], mustContain: [price] })),
];

let failures = 0;
let warnings = 0;
const fail = (page, msg) => { failures++; console.log(`  FAIL  ${page}: ${msg}`); };
const warn = (page, msg) => { warnings++; console.log(`  warn  ${page}: ${msg}`); };
const ok = (msg) => console.log(`  ok    ${msg}`);

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function schemaTypes(html, page) {
  const types = new Set();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, json] of blocks) {
    try {
      const walk = (node) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) return node.forEach(walk);
        if (node["@type"]) [].concat(node["@type"]).forEach((t) => types.add(t));
        Object.values(node).forEach(walk);
      };
      walk(JSON.parse(json));
    } catch (e) {
      fail(page, `structured data does not parse: ${e.message}`);
    }
  }
  return types;
}

console.log(`\nSEO check for ${base} (expected price ${price})\n`);

for (const { path, schema, mustContain } of PAGES) {
  const res = await fetch(base + path, { redirect: "follow" });
  if (res.status !== 200) {
    fail(path, `HTTP ${res.status}`);
    continue;
  }
  const html = await res.text();
  const head = html.slice(0, html.indexOf("</head>"));
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const before = failures;

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  if (!title) fail(path, "missing <title>");
  else if (title.length > 70) warn(path, `title is ${title.length} characters (Google cuts off around 60 to 70)`);

  const description = decode(attr(head.match(/<meta name="description"[^>]*>/)?.[0] ?? "", "content") ?? "");
  if (!description) fail(path, "missing meta description");
  else if (description.length < 70 || description.length > 300) warn(path, `meta description is ${description.length} characters`);

  const canonical = attr(head.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  const expected = CANONICAL_ORIGIN + (path === "/" ? "" : path);
  if (!canonical) fail(path, "missing canonical link");
  else if (canonical.replace(/\/$/, "") !== expected) fail(path, `canonical is ${canonical}, expected ${expected}`);

  if (/<meta name="robots" content="[^"]*noindex/.test(head)) fail(path, "page is set to noindex");

  const h1s = [...visible.matchAll(/<h1[\s>]/g)].length;
  if (h1s !== 1) fail(path, `found ${h1s} <h1> headings, expected exactly 1`);

  const ogImage = attr(head.match(/<meta property="og:image"[^>]*>/)?.[0] ?? "", "content");
  if (!ogImage) fail(path, "missing og:image (the picture shown when the link is shared)");
  else if (!ogImage.startsWith(CANONICAL_ORIGIN)) fail(path, `og:image should be on ${CANONICAL_ORIGIN}, got ${ogImage}`);

  const ogUrl = attr(head.match(/<meta property="og:url"[^>]*>/)?.[0] ?? "", "content");
  if (ogUrl && ogUrl.replace(/\/$/, "") !== expected) fail(path, `og:url is ${ogUrl}, expected ${expected}`);

  const types = schemaTypes(html, path);
  for (const type of schema) if (!types.has(type)) fail(path, `structured data is missing ${type}`);

  for (const text of mustContain) if (!decode(html).includes(text)) fail(path, `expected to find "${text}" in the HTML`);
  for (const stale of ["$49", "$50", "Starting at"]) if (decode(visible).includes(stale) || decode(head).includes(stale)) fail(path, `old pricing text "${stale}" is still on the page`);

  const missingAlt = [...visible.matchAll(/<img\b[^>]*>/g)].filter(([tag]) => !/\balt="/.test(tag)).length;
  if (missingAlt) fail(path, `${missingAlt} image(s) without alt text`);

  if (failures === before) ok(`${path}  "${title.slice(0, 62)}${title.length > 62 ? "..." : ""}"`);
}

// robots.txt, sitemap.xml, llms.txt
const robots = await fetch(`${base}/robots.txt`).then((r) => (r.ok ? r.text() : ""));
if (!robots.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`)) fail("/robots.txt", "does not point to the www sitemap");
else if (/Disallow: \/\s*$/m.test(robots)) fail("/robots.txt", "blocks the whole site");
else ok("/robots.txt");

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => (r.ok ? r.text() : ""));
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/\/$/, ""));
const beforeSitemap = failures;
for (const { path } of PAGES) {
  const expected = CANONICAL_ORIGIN + (path === "/" ? "" : path);
  if (!locs.includes(expected)) fail("/sitemap.xml", `missing ${expected}`);
}
if (failures === beforeSitemap) ok(`/sitemap.xml (${locs.length} URLs)`);

const llms = await fetch(`${base}/llms.txt`).then((r) => (r.ok ? r.text() : ""));
if (!llms.includes(price)) fail("/llms.txt", `does not mention ${price}`);
else if (llms.includes("$49")) fail("/llms.txt", "still mentions $49");
else ok("/llms.txt");

console.log(`\n${failures === 0 ? "All good" : `${failures} problem(s)`}${warnings ? `, ${warnings} warning(s)` : ""}.\n`);
process.exit(failures === 0 ? 0 : 1);

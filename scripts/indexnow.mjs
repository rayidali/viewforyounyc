#!/usr/bin/env node
/**
 * Tell Bing, DuckDuckGo, Yandex & co. that pages changed (IndexNow).
 * Bing's index also feeds ChatGPT search and Copilot, so this helps AI answers too.
 * Google does not use IndexNow; it relies on the sitemap in Search Console.
 *
 *   npm run indexnow                 submit every URL in the live sitemap
 *   npm run indexnow -- /reviews     submit specific paths only
 *
 * Runs automatically after each production deploy (.github/workflows/indexnow.yml).
 * The key is public by design: it only proves the site owner sent the ping.
 */

const SITE = "https://www.viewforyounyc.com";
const KEY = "50f5fb17d9833fcd5a98e9b176e26086";

const paths = process.argv.slice(2);
let urlList;

if (paths.length > 0) {
  urlList = paths.map((p) => new URL(p, SITE).href);
} else {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) {
    console.error(`Could not read the sitemap (${res.status}).`);
    process.exit(1);
  }
  const xml = await res.text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

if (urlList.length === 0) {
  console.error("No URLs to submit.");
  process.exit(1);
}

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet (${keyCheck.status}). Deploy first, then run this again.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: submitted ${urlList.length} URL(s), response ${res.status} ${res.statusText}`);
for (const url of urlList) console.log("  " + url);
if (!res.ok && res.status !== 202) process.exit(1);

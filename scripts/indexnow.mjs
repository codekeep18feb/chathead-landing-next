// scripts/indexnow.mjs — after a deploy, tell IndexNow search engines (Bing, Yandex and others)
// which pages exist, so new and changed pages are crawled within hours instead of days.
// Sends only public page addresses from out/sitemap.xml. The key is public by design: it is
// served at https://sageion.com/<key>.txt to prove we own the site.
import { readFileSync } from "node:fs";

const KEY = "cfc0bcb10d93a71e5feb47a3c4c465c4";
const HOST = "sageion.com";

const sitemap = readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted; 202 is normal while the key is still being checked.
  console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}`);
} catch (err) {
  // Never fail a deploy over this: the sitemap still gets the pages found.
  console.warn(`IndexNow: not sent (${err.message})`);
}

// scripts/indexnow.mjs — after a deploy, tell IndexNow search engines (Bing, Yandex and others)
// which pages exist, so new and changed pages are crawled within hours instead of days.
// Sends only public page addresses from out/sitemap.xml. The key is public by design: it is
// served at https://sageion.com/<key>.txt to prove we own the site.
//
// Wait until GitHub Pages actually serves the key file before pinging. If Bing checks the key
// while the file is not live yet, it marks the key as invalid for the site and keeps refusing
// it ("UserForbiddedToAccessSite"). That happened to our first key: the file and the ping
// shipped in one deploy. If that ever happens again, make a new key file (32 hex characters)
// in public/ and change KEY below.
import { readFileSync } from "node:fs";

const KEY = "cb3081aae60e786cc93cf970aba09533";
const HOST = "sageion.com";
const KEY_URL = `https://${HOST}/${KEY}.txt`;
const WAIT_MS = 5 * 60 * 1000;

const sitemap = readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

async function keyIsLive() {
  try {
    const res = await fetch(`${KEY_URL}?t=${Date.now()}`, { cache: "no-store" });
    return res.ok && (await res.text()).trim() === KEY;
  } catch {
    return false;
  }
}

try {
  const deadline = Date.now() + WAIT_MS;
  while (!(await keyIsLive())) {
    if (Date.now() > deadline) throw new Error(`key file not live at ${KEY_URL} after 5 minutes`);
    await new Promise((r) => setTimeout(r, 10_000));
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
  });
  // 200: accepted. 202: accepted, key still being checked (normal for a new key).
  const detail = res.ok ? "" : ` ${(await res.text()).slice(0, 200)}`;
  console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}${detail}`);
} catch (err) {
  // Never fail a deploy over this: the sitemap still gets the pages found.
  console.warn(`IndexNow: not sent (${err.message})`);
}

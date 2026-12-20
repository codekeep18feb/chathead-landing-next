// src/app/robots.js — lets search engines crawl the site and points them to the sitemap.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://sageion.com/sitemap.xml",
  };
}

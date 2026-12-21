// src/app/sitemap.js — static sitemap for search engines (built into out/sitemap.xml).
import { COMPARISONS } from "./compare/data";

export const dynamic = "force-static";

const SITE = "https://sageion.com";

// Public pages worth indexing. Leave out test and internal pages (herosection, video_test).
const PAGES = [
  "", "crm-controlled-agent-runtime", "platform", "pricing", "deployment", "security", "compare", "why-runtime",
  "restaurant-operations", "solutions", "ai-agent-configuration",
  "server-triggers", "identity", "billing", "documentation", "blog", "resources",
  "partners", "roadmap", "whats-new", "contact_us", "ai-transparency", "subprocessors",
  "dpa", "privacy",
];

export default function sitemap() {
  const pages = PAGES.map((p) => ({
    url: `${SITE}/${p ? `${p}/` : ""}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "compare" || p === "crm-controlled-agent-runtime" ? 0.9 : 0.7,
  }));
  const compares = COMPARISONS.map((c) => ({
    url: `${SITE}/compare/${c.slug}/`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...pages, ...compares];
}

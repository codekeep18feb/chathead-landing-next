// src/app/sitemap.js — static sitemap for search engines (built into out/sitemap.xml).
import { COMPARISONS } from "./compare/data";
import { solutionList } from "./data/solutionList";
import { getPublishedPosts } from "./components/blogs_items/blog/blogPosts";

export const dynamic = "force-static";

const SITE = "https://sageion.com";

// Public pages worth indexing. Leave out test and internal pages (herosection, video_test).
const PAGES = [
  "", "crm-controlled-agent-runtime", "platform", "pricing", "deployment", "security", "compare", "why-runtime",
  "restaurant-operations", "hotel-operations", "solutions", "ai-agent-configuration",
  "server-triggers", "identity", "billing", "documentation", "documentation/on-prem", "blog",
  "partners", "roadmap", "whats-new", "contact_us", "ai-transparency", "shared-responsibility", "subprocessors",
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
  // Every solution page and published post, so a new one is listed by itself (LAND-62)
  const solutions = [...solutionList.useCase, ...solutionList.company_type].map((s) => ({
    url: `${SITE}/solutions/${s.slug}/`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const posts = getPublishedPosts().map((p) => ({
    url: `${SITE}/blog/${p.slug}/`,
    lastModified: p.updatedAt || p.publishedAt,
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [...pages, ...compares, ...solutions, ...posts];
}

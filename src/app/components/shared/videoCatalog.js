// videoCatalog.js
// Central catalog of demo videos.
//
// Fields:
//   title       — modal header
//   description — modal subtext
//   duration    — display label
//   videoUrl    — YouTube embed URL (with start time)
//   endTime     — OPTIONAL end timestamp (seconds) — used to trim the clip
//   comingSoon  — OPTIONAL object { message, ctaLabel, ctaHref } — shown instead of iframe
//
// For plain "no demo yet" entries, set videoUrl: null and provide comingSoon.

const YT = (id, start = 0, end = null) => {
  const base = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
  const params = [start ? `start=${start}` : "", end ? `end=${end}` : ""]
    .filter(Boolean)
    .join("&");
  return params ? `${base}&${params}` : base;
};

export const VIDEO_CATALOG = {
  "api-chaining": {
    title: "API Chaining Demo",
    description: "Complex API workflows built visually in minutes",
    duration: "2:27",
    // rAl5RGkzexs — 19:51 → 22:18
    videoUrl: YT("rAl5RGkzexs", 19 * 60 + 51, 22 * 60 + 18),
  },

  "webhook-async": {
    title: "Async Webhook Demo",
    description: "True pause-and-resume — durable state, no timeouts",
    duration: "9:29",
    // rAl5RGkzexs — 26:34 → 36:03
    videoUrl: YT("rAl5RGkzexs", 26 * 60 + 34, 36 * 60 + 3),
  },

  "form-generation": {
    title: "Generative Forms Demo",
    description: "AI-generated forms with pre-filled data",
    duration: "—",
    videoUrl: null,
    comingSoon: {
      message:
        "The demo for this feature is being recorded. Generative AI Forms is a fully working feature — try it yourself in the admin panel today. We'll publish a workflow walkthrough using it very soon.",
      ctaLabel: "Try It Yourself →",
      ctaHref: "/contact_us",
    },
  },

    "admin-panel": {
    title: "Sageion Platform Demo",
    description: "Live Demo: AI Agent for Inventory Management",
    duration: "Full Walkthrough",
    // Full video starting at 0
    videoUrl: YT("8PYsM8IX-3g", 0),
  },
};
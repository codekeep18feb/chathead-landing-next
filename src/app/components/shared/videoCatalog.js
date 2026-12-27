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

// Parts of the ten public demos (sageion.com's YouTube channel). Links and scenes: demo-videos/youtube.
export const VIDEO_CATALOG = {
  "form-generation": {
    title: "A Form That Is Half Filled Already",
    description: "The chat keeps what the user said and asks only for the picture",
    duration: "0:40",
    videoUrl: YT("htrslDKTJW4", 137, 177),
  },

  "screen-gen": {
    title: "Design a Card With Buttons",
    description: "From an API answer to a card with Approve and Disapprove",
    duration: "1:45",
    videoUrl: YT("CI_wQQx7huI", 82, 187),
  },

  "card-buttons": {
    title: "Buttons That Call Your API",
    description: "Approve one order and reject another, right on the card",
    duration: "0:45",
    videoUrl: YT("CI_wQQx7huI", 240, 285),
  },

  "api-chaining": {
    title: "Build a Chain of API Calls",
    description: "Check the stock, create the order, wait for the manager's decision",
    duration: "1:57",
    videoUrl: YT("-hV_ciAsMEM", 108, 225),
  },

  "webhook-async": {
    title: "Several Steps, One Human Approval",
    description: "The chat waits for a manager's decision, then carries on",
    duration: "0:50",
    videoUrl: YT("-hV_ciAsMEM", 283, 333),
  },

  "create-record": {
    title: "Create a Record From One Sentence",
    description: "The user checks the details before anything is saved",
    duration: "0:38",
    videoUrl: YT("by90imB6q1c", 107, 145),
  },

  "your-rules": {
    title: "Your Rules Have the Last Word",
    description: "An approved order can no longer be changed, and the chat says so",
    duration: "0:44",
    videoUrl: YT("0aUDhmm2QHA", 115, 159),
  },

  "list-cards": {
    title: "Lists as Cards",
    description: "One card for each record, from one API answer",
    duration: "0:45",
    videoUrl: YT("QZMZRyCeRlI", 222, 267),
  },

  "admin-panel": {
    title: "From an API Call to a Working Skill",
    description: "Paste a cURL command, design the card, and let the AI draft the skill",
    duration: "2:47",
    videoUrl: YT("QZMZRyCeRlI", 30, 197),
  },

  "change-answer": {
    title: "Change an Answer Without a Release",
    description: "The same API answer, first as a sentence and then as a card",
    duration: "1:38",
    videoUrl: YT("TPaNRZBneSs", 124, 222),
  },

  "token-encryption": {
    title: "Give Sageion an Encrypted User Token",
    description: "Two small endpoints on your server",
    duration: "0:31",
    videoUrl: YT("DB9gqWg9Jyo", 200, 231),
  },
};

// src/app/whats-new/page.js
import React from "react";
import Link from "next/link";
import styles from "../components/shared/Updates.module.css";

export const metadata = {
  title: "What's New | Sageion",
  description:
    "Recent Sageion releases: on-prem installs, copy an app, bulk cURL and OpenAPI import, run & test, and new connectors.",
};

const releases = [
  {
    date: "December 2026",
    tag: "Deployment & builder release",
    entries: [
      {
        title: "Sageion On-Prem",
        pills: ["Deployment"],
        text: "The full platform now runs on your own servers as one Docker Compose stack — API gateway, service runtime, MongoDB, queue, object storage and mail included.",
        points: [
          "Your own domain, SMTP account, MongoDB and AI endpoints, set in one env file",
          "Signed licence keys issued from Sageion Cloud, bound to your admin domain",
          "The first signup with a valid licence becomes the install owner",
          "Install owner sets the signup policy and sends invitations — no waitlist",
        ],
        link: { href: "/deployment#onprem", label: "Deployment options →" },
      },
      {
        title: "Set up an app like another app",
        pills: ["Builder"],
        text: "Pick an existing app and Sageion walks the new one through the real Agents & Servers pages — Auth, API Configs, Chains, Connectors, Capture Rules and Skills — showing what the source app has and ticking off what you have already copied.",
        points: [
          "Copies settings, branding, auth configs, connectors, API configs, chains and skills",
          "Chains and skills are re-pointed at the new app's own configs",
          "Progress survives reloads and OAuth redirects; going live stays a manual step",
        ],
      },
      {
        title: "Bulk import from cURL and OpenAPI / Swagger",
        pills: ["API Configs"],
        text: "Create many API configs in one sitting instead of one form at a time.",
        points: [
          "Paste a browser “Copy all as cURL”, a file of named cURLs, or JSON",
          "Import OpenAPI 3.x and Swagger 2.0 specs (JSON or YAML, file or paste)",
          "Sample responses per status code come from the spec's examples",
          "Bearer / basic / OAuth2 become {{ token }} and API keys {{ api_key }}",
          "Duplicates, credentials and browser-only headers are flagged before you save",
        ],
      },
      {
        title: "Run API / Run Chain",
        pills: ["Testing"],
        text: "Every API config and chain has a Run button. Fill in the inputs (pre-filled from the original cURL), add a user token if a step needs one, and see the status code and response — chains show a per-step trace, including webhook and manual pauses.",
      },
      {
        title: "Create API configs inline from the chain builder",
        pills: ["Builder"],
        text: "Missing an API while building a chain? Create it from the chain builder without leaving the page.",
      },
      {
        title: "New connectors",
        pills: ["Connectors"],
        text: "Slack, Microsoft Teams, Google Drive, WhatsApp (text and templates), Telegram, Twilio and Stripe (checkout and payment links), with credential-connect dialogs and scope labels in the admin.",
        link: { href: "/platform/connectors", label: "See connectors →" },
      },
      {
        title: "Multi-provider AI routing and caching",
        pills: ["AI Agent"],
        text: "The agent can route between AI providers and caches results, cutting cost and latency for repeat questions.",
      },
      {
        title: "Tenant-level skills, intents and auth",
        pills: ["Platform"],
        text: "Global skills and custom intents can be defined once at tenant level and attached to apps like any other resource. Global auth configs are now kept apart from app-level ones, and a new tenant sidebar gathers all global settings.",
      },
      {
        title: "Quality and reliability",
        pills: ["Engineering"],
        text: "Over 3,000 automated tests added across the backend services, plus fixes to Stripe/Razorpay webhook replay handling and API-key validation for live status. A faster admin: fewer repeat requests on the home and app pages.",
      },
    ],
  },
];

export default function WhatsNewPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.badge}>Changelog</span>
        <h1 className={styles.title}>What's new in Sageion</h1>
        <p className={styles.lead}>
          The latest features and improvements we have shipped. For what is coming
          next, see the <Link href="/roadmap">roadmap</Link>.
        </p>
      </div>

      {releases.map((r) => (
        <section key={r.date} className={styles.release}>
          <div className={styles.releaseMeta}>
            <div className={styles.releaseDate}>{r.date}</div>
            <div className={styles.releaseTag}>{r.tag}</div>
          </div>
          <div className={styles.entries}>
            {r.entries.map((e) => (
              <article key={e.title} className={styles.entry}>
                <div className={styles.entryHead}>
                  <h3 className={styles.entryTitle}>{e.title}</h3>
                  {e.pills?.map((p) => (
                    <span key={p} className={styles.pill}>
                      {p}
                    </span>
                  ))}
                </div>
                <p className={styles.entryText}>{e.text}</p>
                {e.points && (
                  <ul className={styles.list}>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {e.link && (
                  <p className={styles.note}>
                    <Link href={e.link.href}>{e.link.label}</Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

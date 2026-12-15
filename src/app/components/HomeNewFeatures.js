// src/app/components/HomeNewFeatures.js
// Home-page sections for recently shipped features.
import React from "react";
import Link from "next/link";
import page from "../page.module.css";
import styles from "./HomeNewFeatures.module.css";

const BUILD_FASTER = [
  {
    icon: "fa-solid fa-terminal",
    title: "Bulk import from cURL",
    body: "Paste a browser “Copy all as cURL” or a file of requests. Each one becomes an API config with its sample responses — duplicates, credentials and browser-only headers are flagged first.",
    proof: "Dozens of endpoints in one sitting",
  },
  {
    icon: "fa-solid fa-file-code",
    title: "Upload an OpenAPI / Swagger spec",
    body: "OpenAPI 3.x or Swagger 2.0, JSON or YAML. Every operation becomes an API config, with per-status sample responses from the spec and auth turned into {{ token }} / {{ api_key }} placeholders.",
    proof: "Your API docs become agent tools",
  },
  {
    icon: "fa-solid fa-clone",
    title: "Set up an app like another app",
    body: "Launching for a new brand or franchise? Pick an existing app and a guided walk-through copies its auth, API configs, chains, connectors and skills — re-pointed at the new app's own configs.",
    proof: "App #2 takes minutes, not weeks",
  },
  {
    icon: "fa-solid fa-play",
    title: "Run & test from the dashboard",
    body: "Every API config and chain has a Run button. Inputs are pre-filled from the original cURL; chains show a step-by-step trace, including webhook and manual-approval pauses.",
    proof: "Verify before you go live",
  },
];

const CONNECTORS = [
  { icon: "fa-brands fa-slack", name: "Slack" },
  { icon: "fa-brands fa-microsoft", name: "Microsoft Teams" },
  { icon: "fa-brands fa-google-drive", name: "Google Drive" },
  { icon: "fa-brands fa-google", name: "Sheets, Gmail & Calendar" },
  { icon: "fa-brands fa-whatsapp", name: "WhatsApp" },
  { icon: "fa-brands fa-telegram", name: "Telegram" },
  { icon: "fa-solid fa-sms", name: "Twilio SMS" },
  { icon: "fa-brands fa-stripe-s", name: "Stripe" },
];

const DEPLOY = [
  {
    key: "cloud",
    status: ["Live", styles.live],
    title: "Sageion Cloud",
    tag: "Fully managed. Start today.",
    points: [
      "Sign up and connect your APIs the same day",
      "Hosted AI, scaling and upgrades handled for you",
      "Per-tenant isolation out of the box",
    ],
  },
  {
    key: "onprem",
    featured: true,
    status: ["New", styles.new],
    title: "Sageion On-Prem",
    tag: "The whole platform, on your servers.",
    points: [
      "One Docker Compose stack — gateway, services, database, queue, storage",
      "Your own domain, SMTP, MongoDB and AI endpoints",
      "Signed licence; you control who can sign up",
    ],
  },
  {
    key: "hybrid",
    status: ["Coming soon", styles.soon],
    title: "Sageion Hybrid",
    tag: "Your data at home, cloud where it helps.",
    points: [
      "Data, users and credentials stay on your network",
      "Use hosted AI services where you choose",
      "Licences and updates managed from the cloud",
    ],
  },
];

export function BuildFasterSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>✨ New: Faster Onboarding</span>
        <h2 className={page.storyTitle}>
          From API Docs to a Working Agent
          <br />
          <span className={page.storyHighlight}>In an Afternoon</span>
        </h2>
        <p className={page.storySubtitle}>
          You already have the APIs. Bring them in all at once, test them on the
          spot, and reuse a finished app as the template for the next one.
        </p>
      </div>

      <div className={styles.flow}>
        <span className={styles.flowStep}>
          <code>curl</code> / <code>openapi.yaml</code>
        </span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>API Configs</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>Chains &amp; Skills</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>▶ Run &amp; test</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>Live agent</span>
      </div>

      <div className={styles.grid}>
        {BUILD_FASTER.map((f) => (
          <Link key={f.title} href="/whats-new" className={styles.card}>
            <span className={styles.newTag}>NEW</span>
            <div className={styles.icon}>
              <i className={f.icon} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <span className={styles.proof}>✓ {f.proof}</span>
          </Link>
        ))}
      </div>

      <div className={styles.connectors}>
        <div className={styles.connectorsLabel}>Connectors now live</div>
        <div className={styles.chips}>
          {CONNECTORS.map((c) => (
            <span key={c.name} className={styles.chip}>
              <i className={c.icon} /> {c.name}
            </span>
          ))}
        </div>
        <div className={styles.centerLink}>
          <Link href="/platform/connectors">Explore connectors →</Link>
        </div>
      </div>
    </section>
  );
}

export function DeployAnywhereSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>☁️ Cloud · On-Prem · Hybrid</span>
        <h2 className={page.storyTitle}>
          Run Sageion
          <span className={page.storyHighlight}> Where Your Data Lives</span>
        </h2>
        <p className={page.storySubtitle}>
          Same agents, same API configs, same chains — managed by us in the cloud,
          or installed on your own servers when data residency and compliance
          demand it.
        </p>
      </div>

      <div className={styles.deployGrid}>
        {DEPLOY.map((d) => (
          <Link
            key={d.key}
            href={`/deployment#${d.key}`}
            className={`${styles.deployCard} ${d.featured ? styles.deployFeatured : ""}`}
          >
            <span className={`${styles.deployStatus} ${d.status[1]}`}>
              {d.status[0]}
            </span>
            <h3>{d.title}</h3>
            <p className={styles.deployTag}>{d.tag}</p>
            <ul>
              {d.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <span className={styles.deployLink}>Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// src/app/deployment/page.js
import React from "react";
import Link from "next/link";
import styles from "../components/shared/Updates.module.css";

export const metadata = {
  title: "Deployment Options — Sageion Cloud, On-Prem & Hybrid | Sageion",
  description:
    "Run Sageion as a managed cloud service, install it on your own servers with Docker Compose, or mix the two.",
};

const options = [
  {
    key: "cloud",
    icon: "fa-solid fa-cloud",
    color: "#667EEA",
    title: "Sageion Cloud",
    subtitle: "Fully managed. Sign up and build.",
    status: { label: "Live", cls: styles.live },
    text: "We run, scale and patch everything. Create a workspace, attach your APIs and auth server, and your AI agent is live the same day.",
    points: [
      "Serverless backend with per-tenant isolation",
      "Hosted AI query and ingest services",
      "Plan-based billing (Stripe & Razorpay)",
      "Connectors with OAuth: Slack, Teams, Google Drive, WhatsApp, Telegram, Twilio, Stripe",
      "Also the place where on-prem licences are issued",
    ],
    footer: "Best for: restaurant groups and hospitality software teams that want to ship fast with no infrastructure.",
  },
  {
    key: "onprem",
    icon: "fa-solid fa-server",
    color: "#4BCF9E",
    title: "Sageion On-Prem",
    subtitle: "The whole platform, on your servers.",
    status: { label: "New", cls: styles.new },
    text: "The same backend services that power Sageion Cloud, packaged as a single Docker Compose stack. Your data, users and credentials stay on your network; point it at your own AI endpoints and nothing needs to leave it.",
    points: [
      "One compose file: API gateway, Lambda runtime, MongoDB, queue (ElasticMQ), object storage (MinIO) and mail",
      "Your own domain for the API, admin panel and real-time sockets",
      "Your own SMTP / mail identity and your own MongoDB",
      "Point the AI query and ingest services at your own GPU server",
      "Signed licence key: the first signup with a valid licence owns the install",
      "Install owner controls the signup policy and invites new admins",
    ],
    footer: "Best for: hotel chains, large POS and restaurant-software vendors, and franchise groups with data-residency or compliance requirements.",
  },
  {
    key: "hybrid",
    icon: "fa-solid fa-diagram-project",
    color: "#F59E0B",
    title: "Sageion Hybrid",
    subtitle: "Keep data at home, borrow the cloud where it helps.",
    status: { label: "Coming soon", cls: styles.soon },
    text: "Run the platform on-prem while choosing, service by service, what stays local and what uses Sageion Cloud — for example hosted AI inference with a self-hosted data plane.",
    points: [
      "Data, users and credentials stay on your infrastructure",
      "Mix hosted and self-hosted AI services per install",
      "Licences and updates managed from Sageion Cloud",
    ],
    footer: "Talk to us if you want early access.",
  },
];

const comparison = [
  ["Who runs the servers", "Sageion", "You (Docker Compose)", "Shared"],
  ["Where your data lives", "Sageion Cloud", "Your network", "Your network"],
  ["Domain", "sageion.com", "Your own domain", "Your own domain"],
  ["AI query / ingest", "Hosted", "Your GPU server or hosted", "Your choice per service"],
  ["Email delivery", "Sageion", "Your SMTP account", "Your SMTP account"],
  ["Sign-up", "Open sign-up", "Licence owner + invite / signup policy", "Licence owner + invite / signup policy"],
  ["Upgrades", "Automatic", "Pull new images", "Coordinated"],
  ["Status", "Live", "New", "Coming soon"],
];

export default function DeploymentPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.badge}>Deployment options</span>
        <h1 className={styles.title}>Run Sageion where your business needs it</h1>
        <p className={styles.lead}>
          One platform, three ways to run it. Start on Sageion Cloud in minutes, or
          install the full stack on your own servers so guest, order and payment
          data stays in your network — same agents, same API configs, same chains.
        </p>
      </div>

      <section className={styles.section}>
        <div className={styles.grid}>
          {options.map((o) => (
            <div key={o.key} id={o.key} className={styles.card}>
              <span className={`${styles.status} ${o.status.cls}`}>{o.status.label}</span>
              <div className={styles.cardIcon} style={{ background: o.color }}>
                <i className={o.icon} />
              </div>
              <h2 className={styles.cardTitle}>{o.title}</h2>
              <p className={styles.cardSubtitle}>{o.subtitle}</p>
              <p className={styles.cardText}>{o.text}</p>
              <ul className={styles.list}>
                {o.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className={styles.cardFooter}>{o.footer}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How an on-prem install works</h2>
        <p className={styles.sectionLead}>
          Every backend service reads its hosts, mail identity, database and secrets
          from one environment file. Leave a value blank and it behaves exactly as it
          does on Sageion Cloud.
        </p>
        <ol className={styles.steps}>
          <li>
            <strong>Get a licence</strong>
            Sageion issues a signed licence key, bound to your admin domain.
          </li>
          <li>
            <strong>Fill in site.env</strong>
            Your API domain, SMTP account, MongoDB URI and secrets.
          </li>
          <li>
            <strong>docker compose up</strong>
            Gateway, runtime, database, queue, storage and every service start together.
          </li>
          <li>
            <strong>First signup owns it</strong>
            Sign up with the licence key to become the install owner.
          </li>
          <li>
            <strong>Invite your team</strong>
            Set the signup policy and approve or invite admins — no waitlist.
          </li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Side by side</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th></th>
                <th>Cloud</th>
                <th>On-Prem</th>
                <th>Hybrid</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, ...cols]) => (
                <tr key={label}>
                  <td>{label}</td>
                  {cols.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.cta}>
        <h2 className={styles.sectionTitle}>Not sure which fits?</h2>
        <p className={styles.sectionLead} style={{ margin: "0 auto" }}>
          Tell us about your data and compliance needs and we will help you pick.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact_us" className={styles.primaryBtn}>
            Talk to us about On-Prem
          </Link>
          <a href="https://admin.sageion.com/signup" className={styles.secondaryBtn}>
            Start on Sageion Cloud
          </a>
        </div>
      </section>
    </main>
  );
}

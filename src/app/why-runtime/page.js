// src/app/why-runtime/page.js
"use client";

import React from "react";
import Link from "next/link";
import styles from "./WhyRuntime.module.css";
import DevEffort from "../components/shared/DevEffort";

export default function WhyRuntimePage() {
  const comparisons = [
    { aspect: "Runtime provided", framework: "You build it", sageion: "Built-in", },
    { aspect: "Async + webhooks", framework: "You write retry + resume logic", sageion: "Durable pause/resume primitive", },
    { aspect: "Multi-tenancy", framework: "You own tenant isolation", sageion: "Opt-in attachment model", },
    { aspect: "Usage attribution", framework: "You own attribution", sageion: "Every run tagged with app and user", },
    { aspect: "Connector execution", framework: "You write Slack/Google code", sageion: "Schema-driven operation registry", },
    { aspect: "Security surface", framework: "You own the secrets layer", sageion: "Isolated stack, per-tenant secrets", },
    { aspect: "Deterministic routing", framework: "Custom — usually LLM-allowed", sageion: "LLM classifies intent only", },
    { aspect: "Time to first workflow", framework: "Weeks", sageion: "Days", },
    { aspect: "Ops burden", framework: "Yours", sageion: "Sageion's", },
    { aspect: "Billing attribution", framework: "You build it", sageion: "Per-execution (app_name + uid)" },
    { aspect: "Data custody", framework: "Full context required", sageion: "Short-lived copies, deleted on a schedule" },
    { aspect: "Billing lock-in", framework: "Bundled / contractual", sageion: "Designed for exit" },
  ];

  // The same six as in the sales deck (LAND-108). Each is covered by a test or by how the runtime stores a waiting run.
  const met = [
    ["Race condition", "Your backend answers before our step is even saved?", "We keep the answer, and the run picks it up."],
    ["Out-of-order events", "\"Done\" arrives before \"started\"?", "The order does not matter. We tested 720 of them."],
    ["State recovery", "The user reloads the page in the middle?", "Same step, still there."],
    ["Zombie tasks", "Nobody ever approves?", "The wait ends at the time you set, and the chat says so."],
    ["Idempotency", "\"Confirm\" is sent twice?", "It runs once."],
    ["Identity spoofing", "Someone changes the user ID in the browser?", "Refused, when you use signed user IDs."],
  ];

  // Moved here from the home page: which parts the AI may touch.
  const aiRows = [
    { concern: "Understanding the request (intent)", ai: true },
    { concern: "API URL, method and authentication", ai: false },
    { concern: "Business data in the answer (prices, stock, status)", ai: false },
    { concern: "Rendering forms, tables and cards", ai: false },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>⚔️ Runtime, Not Framework</div>
        <h1 className={styles.heroTitle}>
          Why Not Just <span className={styles.highlight}>Use LangChain?</span>
        </h1>
        <p className={styles.heroSubtitle}>
          It's the first question every CTO asks. It deserves an honest answer.
          Frameworks give you building blocks — you still build the runtime. We
          give you the runtime, ready to ship.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Framework vs. Runtime</h2>
        <p className={styles.sectionSubtitle}>
          Same goal, fundamentally different starting point.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Framework (Lyzr, LangChain, CrewAI)</th>
                <th>Sageion Runtime</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, i) => (
                <tr key={i}>
                  <td className={styles.aspectCell}>{row.aspect}</td>
                  <td className={styles.frameworkCell}>{row.framework}</td>
                  <td className={styles.sageionCell}>{row.sageion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="met-these">
        <h2 id="met-these" className={styles.sectionTitle}>Has Your Agent Met These Yet?</h2>
        <p className={styles.sectionSubtitle}>They never show up in the demo. They show up with real users.</p>
        <div className={styles.cardGrid}>
          {met.map(([name, question, answer]) => (
            <div key={name} className={styles.card}>
              <h3>{name}</h3>
              <p>{question}</p>
              <p className={styles.cardNote}>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What the AI Decides, and What It Never Does</h2>
        <p className={styles.sectionSubtitle}>
          The model is used where language understanding helps. Everything that
          touches your business runs through configured, deterministic steps.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Concern</th>
                <th>Deterministic</th>
                <th>AI allowed</th>
              </tr>
            </thead>
            <tbody>
              {aiRows.map((row) => (
                <tr key={row.concern}>
                  <td className={styles.aspectCell}>{row.concern}</td>
                  <td className={styles.sageionCell}>
                    {row.ai ? "—" : "✅"}
                    {row.note ? ` (${row.note})` : ""}
                  </td>
                  <td className={styles.frameworkCell}>{row.ai ? "✅" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What "Runtime" Actually Means Here</h2>

        <div className={styles.cardGrid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>⏳</div>
            <h3>Durable Async</h3>
            <p>
              The model doesn't wait. A workflow pauses, its state lands in
              DynamoDB, and the request returns. When the webhook arrives, the
              workflow resumes exactly where it stopped.
            </p>
            <p className={styles.cardNote}>
              In a framework, you write this. Retry logic, state persistence,
              resumption, correlation IDs — all yours.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>🔌</div>
            <h3>Connectors</h3>
            <p>
              Slack, Sheets, Gmail, Calendar, and every future integration ship
              as schema-driven operations. The admin form is generated. No
              frontend deploy.
            </p>
            <p className={styles.cardNote}>
              In a framework, every connector is a new library, a new auth flow,
              a new UI form. You own it forever.
            </p>
          </div>

          <div className={styles.card}>
  <div className={styles.cardIcon}>💰</div>
  <h3>Metering, Not Custody</h3>
  <p>
    Every execution carries app_name and uid. That's the entire billing surface.
    You build the invoice, not the pipeline. The runtime does not keep your
    customer profiles, order history or pricing: they pass through to answer a request, and
    billing uses only a reference you can resolve.
  </p>
  <p className={styles.cardNote}>
    In a framework, you build both the metering and the custody layer. Every
    dollar of revenue needs a data pipeline.
  </p>
</div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>🛡️</div>
            <h3>Isolated Security</h3>
            <p>
              Per-tenant Secrets Manager namespaces. RSA + AES-GCM token
              encryption. Connector runs on its own Lambda with its own IAM. No
              cross-contamination.
            </p>
            <p className={styles.cardNote}>
              In a framework, you build the entire secrets layer. One misconfig
              and the blast radius is every tenant.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>📊</div>
            <h3>Usage Attribution</h3>
            <p>
              Every run is recorded with its <code>app_id</code> and{" "}
              <code>user_id</code>, so usage by customer starts from data that
              already exists. Per-customer usage reports are not built yet.
            </p>
            <p className={styles.cardNote}>
              In a framework, you own the attribution layer. Every dollar of
              revenue requires a data pipeline.
            </p>
          </div>
        </div>
      </section>

      <DevEffort page="runtime" />

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>
          Ship in Days. Not Quarters.
        </h2>
        <p className={styles.ctaSubtitle}>
          You don't pay us for the framework. You pay us for the runtime that
          ships with it — and the years of infrastructure engineering baked in.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/pricing" className={styles.primaryBtn}>See Pricing →</Link>
          <Link href="/contact_us" className={styles.secondaryBtn}>Book a Demo</Link>
        </div>
      </section>
    </div>
  );
}
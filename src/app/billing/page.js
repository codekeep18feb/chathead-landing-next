// src/app/billing/page.js
"use client";

import React from "react";
import Link from "next/link";
import styles from "./Billing.module.css";

export default function BillingPage() {
  // Every statement here is checked against the code (LAND-38): executionHistoryHandler
  // persistence.py (run records, TTLs, opt-in body capture), the admin AnalyticsPanel,
  // PlanHandler constants.py (plan allowances), and the compliance retention table.
  const primitives = [
    {
      icon: "🏷️",
      title: "A record of every run",
      description:
        "Each agent run is saved with the app (which of your customers) and the signed-in user it ran for, plus its steps, timing and status. Successful runs are kept 7 days, failed runs 30 days.",
    },
    {
      icon: "📊",
      title: "Usage in your admin",
      description:
        "See totals for your account: agent runs, AI messages, run health and failures, a breakdown by skill, and how many signed-in users each app has.",
    },
    {
      icon: "💰",
      title: "Flat plans, no per-token bills",
      description:
        "Each plan has monthly allowances for agent runs, AI messages and users. They are checked as agents run, so a bill never surprises you.",
    },
    {
      icon: "🔒",
      title: "Minimal data custody",
      description:
        "Agents work from a reference: the uid is an opaque identifier only your product knows how to resolve. Customer profiles, order history, menus and pricing stay in your systems.",
    },
  ];

  const objections = [
    {
      question: "Can I bill each of my customers for their usage?",
      answer:
        "Not from Sageion yet. Every run already carries the app and user it belongs to, but the admin shows totals for your account, and there is no per-customer usage report or export today. If you need one for invoicing, tell us: it is the next piece we want to build, with you.",
    },
    {
      question: "Can I set limits per customer?",
      answer:
        "Not yet. Your plan's allowances are enforced for your whole account. Rate limits and usage caps are on our roadmap; per-customer limits would build on the same checks.",
    },
    {
      question: "How much of my customers' data do you hold?",
      answer:
        "As little as the work needs. Guest messages and form submissions are kept 30 days, run records 7 or 30 days, and API request and response bodies only if you switch capture on for that API. Customer profiles, order history and pricing stay in your database and pass through only to answer a request.",
    },
    {
      question: "What happens if I leave Sageion?",
      answer:
        "Your users, your data and your APIs never moved, so there is nothing to migrate back. What Sageion held expires on the schedule above.",
    },
  ];

  return (
    <div className={styles.page}>
      {/* ============== HERO ============== */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>💰 Usage & Data Custody</div>
        <h1 className={styles.heroTitle}>
          Know Which Customer Ran What.
          <br />
          <span className={styles.highlight}>Hold Almost Nothing.</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Your CFO and your CISO ask two questions in the same meeting: what did
          each customer use, and how much of our customers&apos; data do you hold?
          Here is what Sageion records today, what it keeps, and what is not
          built yet.
        </p>
      </section>

      {/* ============== THE PRIMITIVE ============== */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>🔑 The Primitive</span>
          <h2 className={styles.sectionTitle}>
            Every run is tagged with{" "}
            <span className={styles.highlight}>who it was for</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Three identifiers travel with every agent run. They are the basis
            for usage by customer and by user.
          </p>
        </div>

        <div className={styles.tupleCard}>
          <div className={styles.tupleRow}>
            <span className={styles.tupleKey}>app_id</span>
            <span className={styles.tupleValue}>
              which of your customers (brand, outlet, etc.) the run belongs to
            </span>
          </div>
          <div className={styles.tupleRow}>
            <span className={styles.tupleKey}>user_id</span>
            <span className={styles.tupleValue}>
              which signed-in user the agent acted for
            </span>
          </div>
          <div className={styles.tupleRow}>
            <span className={styles.tupleKey}>uid</span>
            <span className={styles.tupleValue}>
              your own reference — an opaque mapping only you can resolve
            </span>
          </div>
        </div>

        <div className={styles.primitivesGrid}>
          {primitives.map((p, i) => (
            <div key={i} className={styles.primitiveCard}>
              <div className={styles.primitiveIcon}>{p.icon}</div>
              <h3 className={styles.primitiveTitle}>{p.title}</h3>
              <p className={styles.primitiveDescription}>{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============== OBJECTION HANDLING ============== */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>🎯 The Four Questions</span>
          <h2 className={styles.sectionTitle}>
            Straight answers for your CFO and CISO
          </h2>
        </div>

        <div className={styles.objectionsGrid}>
          {objections.map((obj, i) => (
            <div key={i} className={styles.objectionCard}>
              <div className={styles.objectionQuestion}>
                <span className={styles.objectionQuote}>"</span>
                {obj.question}
              </div>
              <div className={styles.objectionAnswer}>{obj.answer}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============== CUSTODY BOUNDARY ============== */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>🔒 Custody Boundary</span>
          <h2 className={styles.sectionTitle}>
            What the runtime holds —{" "}
            <span className={styles.highlight}>and what it doesn't</span>
          </h2>
        </div>

        <div className={styles.custodyGrid}>
          <div className={styles.custodyColumn}>
            <div className={styles.custodyHeader}>
              <span className={styles.custodyIcon}>✅</span>
              <h3>What the runtime holds</h3>
            </div>
            <ul className={styles.custodyList}>
              <li>The opaque <code>uid</code> reference (a mapping only you can resolve)</li>
              <li>Run records: app, user, steps, timing, status (7 days, or 30 if failed)</li>
              <li>Guest messages and form submissions (30 days)</li>
              <li>State of runs that are waiting (until they finish or time out)</li>
              <li>Request and response bodies, only if you turn capture on for an API</li>
            </ul>
          </div>

          <div className={styles.custodyColumn}>
            <div className={`${styles.custodyHeader} ${styles.custodyHeaderNever}`}>
              <span className={styles.custodyIcon}>❌</span>
              <h3>What the runtime never holds</h3>
            </div>
            <ul className={`${styles.custodyList} ${styles.custodyListNever}`}>
              <li>Your customer records and profiles</li>
              <li>Order history or menu contents</li>
              <li>Pricing, discounts, or policy data</li>
              <li>API request or response bodies, unless you turn capture on</li>
              <li>Plaintext credentials (user tokens travel encrypted)</li>
            </ul>
          </div>
        </div>

        <div className={styles.custodyNote}>
          <strong>Retention:</strong> everything Sageion keeps expires on its own:
          run records after 7 days (30 if the run failed), guest messages and form
          submissions after 30 days. API request and response bodies are not
          stored unless you turn capture on for that API.
        </div>
      </section>

      {/* ============== WHAT IS NEXT ============== */}
      <section className={styles.section}>
        <div className={styles.lockinCard}>
          <div className={styles.lockinIcon}>🧭</div>
          <h2 className={styles.lockinTitle}>
            Billing your own customers? Shape it with us.
          </h2>
          <p className={styles.lockinText}>
            Per-customer usage reports, exports and limits are not built yet. The
            records they need are already there: every run knows its app and its
            user. If you plan to bill your customers for AI agents, tell us what
            your invoice needs, and we will build it around your case.
          </p>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2 className={styles.ctaTitle}>
            Talk to us about usage and billing
          </h2>
          <p className={styles.ctaSubtitle}>
            Book a 30-minute call: we will show the run records and usage in the
            admin, walk through what Sageion keeps and for how long, and hear what
            your invoicing needs.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact_us" className={styles.primaryBtn}>
              Book a Demo →
            </Link>
            <Link href="/pricing" className={styles.secondaryBtn}>
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
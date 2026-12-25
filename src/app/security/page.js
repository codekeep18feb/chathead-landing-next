// src/app/security/page.js
"use client";

import React from "react";
import Link from "next/link";
import styles from "./Security.module.css";
import DevEffort from "../components/shared/DevEffort";

export default function SecurityPage() {
  const principles = [
    {
      icon: "🛡️",
      title: "Little Kept, Deleted on a Schedule",
      description:
        "API request and response contents are recorded only if you turn capture on. Conversations are kept 30 days so the agent can follow them, then deleted automatically. Guest text is masked in our logs.",
      detail: "Conversations 30 days · run history 7/30 days · logs 14 days",
    },
    {
      icon: "🔑",
      title: "You Own Your Users & Auth",
      description:
        "Your users live in your identity server. Tokens are minted by you. We never see a password. We receive an encrypted JWT, use it only to call your APIs, and delete it within 24 hours.",
      detail: "RSA-2048 wrapped AES-256-GCM. Plaintext JWTs are rejected.",
    },
    {
      icon: "🔐",
      title: "Per-Tenant Secrets",
      description:
        "Every tenant's OAuth tokens live in their own Secrets Manager namespace. Rotation is scoped. Revocation is scoped. A compromise in one tenant cannot touch another.",
      detail: "{Prefix}/sageion/oauth-token/{tenant}/{app}/* — isolated per app.",
    },
    {
      icon: "🗂️",
      title: "Your Systems Stay the Source",
      description:
        "The AI agent calls your APIs with your credentials and returns the result to your product. Your records live in your backend; we keep only short-lived copies of what a guest typed.",
      detail: "We are the routing layer, not your database.",
    },
    {
      icon: "📋",
      title: "Export or Erase Any Guest",
      description:
        "Answer a guest's access or deletion request in one call: export or erase everything Sageion holds about them. If you leave, your users and records are still in your systems.",
      detail: "POST /privacy_request {action: export | erase}",
    },
    {
      icon: "🔍",
      title: "Auditable by Construction",
      description:
        "Every tenant has its own secret namespace. Every execution carries app_name and user_id. A compliance auditor sees the separation without reading code.",
      detail: "Two isolated stacks: AutoBot and Connector. Separate IAM.",
    },
  ];

  const compliance = [
    {
      name: "GDPR",
      status: "Aligned",
      kind: "self",
      text: "Data processing agreement, published subprocessor list, guest data export and erasure on request, and retention limits that delete data on a schedule.",
    },
    {
      name: "India DPDP Act",
      status: "Aligned",
      kind: "self",
      text: "A grievance officer, erasure on request, data kept only as long as needed, and breach notice to the Data Protection Board and customers.",
    },
    {
      name: "CCPA / CPRA",
      status: "Service provider",
      kind: "met",
      text: "We act only on the business's instructions and never sell or share personal information.",
    },
    {
      name: "EU AI Act",
      status: "Aligned",
      kind: "self",
      text: "Guests are told they are talking to an AI, and our AI transparency page explains how the agent works and its limits.",
    },
    {
      name: "PCI DSS",
      status: "Card-free",
      kind: "met",
      text: "Cards are handled by Stripe and Razorpay. We never see or store card numbers, and payment webhooks are signature-checked.",
    },
    {
      name: "NIST SSDF",
      status: "Aligned",
      kind: "self",
      text: "Reviewed changes, pinned and hash-checked dependencies, and secret and vulnerability scans on every push.",
    },
    {
      name: "OWASP Top 10 and LLM Top 10",
      status: "Reviewed",
      kind: "self",
      text: "Every change is reviewed against the OWASP web, API and LLM risk lists, including prompt injection and excessive agency, with static analysis on every push.",
    },
    {
      name: "CIS Docker Benchmark",
      status: "Hardened",
      kind: "self",
      text: "On-prem images run as non-root, are pinned by digest, have health checks, and can run with read-only file systems.",
    },
    {
      name: "CSA STAR Level 1",
      status: "In progress",
      kind: "planned",
      text: "Every control of the Cloud Controls Matrix answered in a CAIQ v4 self-assessment, available on request. Submission to the STAR Registry is in progress.",
    },
    {
      name: "NIST AI RMF",
      status: "Aligned",
      kind: "self",
      text: "AI risks mapped and managed in our AI governance policy.",
    },
    {
      name: "SOC 2",
      status: "In progress",
      kind: "planned",
      text: "Controls for security, availability, confidentiality and privacy are designed and documented. The audit is planned; we are not SOC 2 certified yet.",
    },
    {
      name: "ISO/IEC 27001 and 42001",
      status: "Aligned",
      kind: "planned",
      text: "Our information security and AI management policies are written to follow both standards. We are not certified.",
    },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>🛡️ Security & Compliance</div>
        <h1 className={styles.heroTitle}>
          We Keep Little, Briefly.<br />
          <span className={styles.highlight}>You Hold Everything Else.</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Enterprise buyers ask &quot;where does my data live?&quot; Your records
          stay where they already live. Sageion routes requests, returns results,
          and keeps only what a conversation needs, for a set time.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className="visually-hidden">Security principles</h2>
        <div className={styles.principlesGrid}>
          {principles.map((p, i) => (
            <div key={i} className={styles.principleCard}>
              <div className={styles.principleIcon}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className={styles.principleDetail}>
                <code>{p.detail}</code>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What a CISO Reviewer Will Find</h2>
        <div className={styles.auditGrid}>
          <div className={styles.auditItem}>
            <strong>Two isolated stacks</strong>
            <p>AutoBot (control plane) and Connector (execution plane) deploy independently. No shared Lambda, no shared IAM role.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Per-tenant secret namespaces</strong>
            <p>Secrets Manager paths are <code>{`{Prefix}/sageion/oauth-token/{tenant}/*`}</code>. A wildcard scan shows exactly which secrets belong to which tenant.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Explicit opt-in model</strong>
            <p>Tenant resources are invisible to apps until explicitly attached. Fail-hard guards prevent accidental cross-tenant access.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Encrypted tokens, always</strong>
            <p>Plaintext JWTs are rejected outright. Only RSA-OAEP + AES-256-GCM ciphertext is ever accepted by the runtime.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Signed user IDs</strong>
            <p>Your server can sign each user&apos;s ID. When you require it in the admin, an unsigned or wrongly signed ID gets no access to that user&apos;s account.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Two-step sign-in for admins</strong>
            <p>Authenticator-app codes with single-use recovery codes. The two-step secret is stored encrypted.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Sign-in protection</strong>
            <p>Passwords of 12+ characters with common ones refused, lockout after repeated failures, and password-reset links that work once and expire after an hour.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Pinned, scanned supply chain</strong>
            <p>Container images pinned by digest, Python dependencies installed from hash-checked lock files, and secret and vulnerability scans on every push.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Mapped controls</strong>
            <p>A CSA STAR CAIQ v4 questionnaire, with controls mapped to SOC 2, ISO/IEC 27001 and ISO/IEC 42001, is available on request.</p>
          </div>
        </div>
      </section>

      <DevEffort page="security" />

      <section className={styles.section} id="compliance">
        <h2 className={styles.sectionTitle}>Compliance</h2>
        <p className={styles.sectionIntro}>
          The laws and frameworks enterprise buyers ask about, and how Sageion meets each one.
        </p>
        <div className={styles.complianceGrid}>
          {compliance.map((c) => (
            <div key={c.name} className={styles.complianceItem}>
              <div className={styles.complianceHead}>
                <strong>{c.name}</strong>
                <span className={`${styles.status} ${styles[c.kind]}`}>{c.status}</span>
              </div>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
        <p className={styles.complianceNote}>
          Our CAIQ v4 questionnaire and controls mapping are available on request:{" "}
          <a href="mailto:support@sageion.com">support@sageion.com</a>.
        </p>
      </section>

      <section className={styles.section} id="disclosure">
        <h2 className={styles.sectionTitle}>Report a Vulnerability</h2>
        <div className={styles.auditGrid}>
          <div className={styles.auditItem}>
            <strong>How to report</strong>
            <p>Email <a href="mailto:support@sageion.com">support@sageion.com</a> with &quot;Security&quot; in the subject: what you found, where, and the steps to reproduce it. Our contact details are also in <a href="/.well-known/security.txt">security.txt</a>.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>What we do</strong>
            <p>We acknowledge your report, keep you updated while we fix it, and credit you if you wish once the fix is out. Please give us reasonable time before disclosing.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Good-faith research</strong>
            <p>We will not pursue legal action for research that avoids privacy violations and service disruption, uses only your own accounts or test data, and stops once you have shown the issue.</p>
          </div>
          <div className={styles.auditItem}>
            <strong>Out of scope</strong>
            <p>Denial of service, social engineering, physical attacks, spam, and reports from automated scanners without a demonstrated impact.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>
          Want the Full Security Review Package?
        </h2>
        <p className={styles.ctaSubtitle}>
          Our architecture documentation covers every stack, IAM role, and secret namespace. 
          Book a call and our team will walk your CISO through it.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact_us" className={styles.primaryBtn}>Book a Security Review</Link>
          <Link href="/dpa" className={styles.secondaryBtn}>Data Processing Terms</Link>
        </div>
      </section>
    </div>
  );
}
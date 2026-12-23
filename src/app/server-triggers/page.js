// src/app/server-triggers/page.js
// Starting an agent from a customer's server is planned, not built: say so (LAND-56).
import React from "react";
import Link from "next/link";
import styles from "./ServerTriggers.module.css";

const useCases = [
  { icon: "⏰", title: "On a schedule", trigger: "Every Monday at 6 am", workflow: "Add up weekend sales → message the owner" },
  { icon: "💳", title: "When something happens", trigger: "A payment fails", workflow: "Check the customer's history → ask a manager about a refund" },
  { icon: "📊", title: "In bulk", trigger: "Your nightly data sync", workflow: "Run the same chain for each new record" },
  { icon: "🔔", title: "From other systems", trigger: "A fridge gets too warm", workflow: "Tell the manager → open a maintenance request" },
];

export default function ServerTriggersPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>🔜 On the way</div>
        <h1 className={styles.heroTitle}>
          Start Agents<br />
          <span className={styles.highlight}>From Your Own Backend.</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Today a user starts an agent from the assistant in your app. Next, your server will be
          able to start the same chains on a schedule or when something happens. It is planned,
          not available yet.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What Your Backend Can Do Today</h2>
          <p className={styles.sectionSubtitle}>
            Once a user has started a run, your server already takes part in it, with the{" "}
            <code>@sageion/node</code> package.
          </p>
        </div>
        <div className={styles.guaranteesGrid}>
          <div className={styles.guarantee}>
            <strong>Continue a waiting run</strong>
            <p><code>resumeChain()</code> moves it to the next step when a manager approves or a slow job finishes.</p>
          </div>
          <div className={styles.guarantee}>
            <strong>End a run early</strong>
            <p><code>finishChain()</code> stops it and shows the user the final answer.</p>
          </div>
          <div className={styles.guarantee}>
            <strong>Message your team</strong>
            <p>A chain step can post to Slack or Teams, or send an email or a text, while the run goes on.</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What Starting From Your Backend Will Add</h2>
        </div>
        <div className={styles.useCaseGrid}>
          {useCases.map((uc) => (
            <div key={uc.title} className={styles.useCaseCard}>
              <div className={styles.useCaseIcon}>{uc.icon}</div>
              <h3 className={styles.useCaseTitle}>{uc.title}</h3>
              <div className={styles.useCaseRow}>
                <span className={styles.useCaseLabel}>Starts when:</span>
                <span>{uc.trigger}</span>
              </div>
              <div className={styles.useCaseRow}>
                <span className={styles.useCaseLabel}>Runs:</span>
                <span>{uc.workflow}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Need This? Tell Us Your Case</h2>
        <p className={styles.ctaSubtitle}>
          We are deciding how it should work. Your use case helps us build the right thing first.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact_us" className={styles.primaryBtn}>Talk to Us</Link>
          <Link href="/documentation#v2_backend_integration" className={styles.secondaryBtn}>Read the Backend Guide</Link>
        </div>
      </section>
    </div>
  );
}

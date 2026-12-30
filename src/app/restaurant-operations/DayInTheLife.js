// src/app/restaurant-operations/DayInTheLife.js
// One day, hour by hour: shared by /restaurant-operations and /hotel-operations.
import React from "react";
import Link from "next/link";
import styles from "./RestaurantOps.module.css";

export default function DayInTheLife({ badge, who, timeline, ctaTitle, ctaText }) {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>{badge}</div>
        <h1 className={styles.heroTitle}>
          A Tuesday in the Life of a<br />
          <span className={styles.highlight}>{who}</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Every interaction below is powered by your existing backend APIs — 
          no new database, no new infrastructure. Just the AI agent routing 
          intents to the APIs you already have.
        </p>
      </section>

      <section className={styles.timelineSection}>
        <div className={styles.timeline}>
          {timeline.map((item, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineTime}>{item.time}</div>
              <div className={styles.timelineDot}>
                <span>{item.icon}</span>
              </div>
              <div className={styles.timelineCard}>
                <div className={styles.timelineRole}>{item.role}</div>
                <div className={styles.timelinePrompt}>"{item.prompt}"</div>
                <div className={styles.timelineFlow}>
                  <span className={styles.flowLabel}>Flow:</span>
                  <span className={styles.flowText}>{item.action}</span>
                </div>
                <div className={styles.timelineImpact}>
                  <span>💡</span>
                  <span>{item.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>{ctaTitle}</h2>
        <p className={styles.ctaSubtitle}>
          {ctaText}
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact_us" className={styles.primaryBtn}>Book a Demo</Link>
          <Link href="/pricing" className={styles.secondaryBtn}>See Pricing</Link>
        </div>
      </section>
    </div>
  );
}

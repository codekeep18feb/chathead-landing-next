import Link from "next/link";
import page from "../page.module.css";
import styles from "./TrustBadges.module.css";

// A short version of the Compliance section on /security. Keep the wording in step with it.
const BADGES = [
  { code: "GDPR", name: "GDPR", note: "DPA, export and erasure on request", tone: "eu" },
  { code: "DPDP", name: "India DPDP Act", note: "Grievance officer, erasure, breach notice", tone: "in" },
  { code: "CCPA", name: "CCPA / CPRA", note: "Service provider, never sells data", tone: "us" },
  { code: "AI", name: "EU AI Act", note: "Guests are told it is an AI", tone: "eu" },
  { code: "OWASP", name: "OWASP Top 10", note: "Changes reviewed for web and LLM risks", tone: "sec" },
  { code: "CAIQ", name: "CSA CAIQ v4", note: "Self-assessment done; STAR listing in progress", tone: "sec" },
];

function Shield() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Zm-1.2 13.6-3.4-3.4 1.4-1.4 2 2 4.6-4.6 1.4 1.4-6 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TrustBadgesSection() {
  return (
    <section className={styles.section} aria-labelledby="trust-title">
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>🛡️ Security & Compliance</span>
        <h2 id="trust-title" className={page.storyTitle}>
          Built for the Rules
          <span className={page.storyHighlight}> Your Customers Ask About</span>
        </h2>
      </div>

      <ul className={styles.grid}>
        {BADGES.map((b) => (
          <li key={b.name}>
            <Link href="/security/#compliance" className={styles.card}>
              <span className={`${styles.mark} ${styles[b.tone]}`}>{b.code}</span>
              <span className={styles.text}>
                <span className={styles.name}>
                  {b.name}
                  <span className={styles.check}><Shield /></span>
                </span>
                <span className={styles.note}>{b.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.more}>
        <Link href="/security/#compliance" className={styles.moreLink}>
          View all compliance <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

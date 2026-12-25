import React from "react";
import styles from "./OnPremLicences.module.css";

// On-prem licences. Caps match LicenceIssuer src/licence_issuer.py TIER_PRESETS; the install
// enforces them from its signed licence. You run the servers and the AI, so guests, AI messages
// and invocations are not metered on prem.
const TIERS = [
  {
    name: "Evaluation",
    price: "Free",
    period: "for 30 days",
    rows: ["Try it on your own servers first", "1 brand, 3 apps, 3 team members", "50 hosted AI messages a month", "Your own AI models"],
    cta: "Get your free licence",
    href: "https://admin.sageion.com/", // the account owner opens Try on-prem (ADM-115)
  },
  {
    name: "Business",
    price: "₹4,99,000",
    period: "per year",
    rows: ["1 brand", "50 apps (more in packs of 50)", "25 team members", "Any AI model, on your own keys", "Hosted AI as an add-on", "2 free test installs"],
    cta: "Talk to us",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "From ₹12,00,000",
    period: "per year",
    rows: ["Brands by contract", "Apps by contract", "No team member limit", "50,000 hosted AI messages a month", "Priority support", "2 free test installs"],
    cta: "Talk to us",
  },
];

const ADD_ONS = [
  ["Hosted AI", "10,000 AI messages a month answered by Sageion's models", "₹7,500 / month"],
  ["More apps", "50 more apps on a Business licence", "₹75,000 / year"],
];

export default function OnPremLicences() {
  return (
    <section className={styles.section} aria-labelledby="onprem-title">
      <h2 id="onprem-title" className={styles.title}>Run Sageion on your own servers</h2>
      <p className={styles.lede}>
        For software vendors and groups that keep data in house. A signed licence, bound to your admin domain, sets
        what your install allows. Usage on your servers isn&apos;t metered, and you choose the AI model for each job,
        with your own keys, a backup model, or Sageion-hosted AI.
      </p>

      <div className={styles.tiers}>
        {TIERS.map((t) => (
          <div key={t.name} className={`${styles.tier} ${t.featured ? styles.featured : ""}`}>
            <h3 className={styles.tierName}>{t.name}</h3>
            <p className={styles.price}>
              <span className={styles.amount}>{t.price}</span> <span className={styles.period}>{t.period}</span>
            </p>
            <ul className={styles.list}>
              {t.rows.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a className={styles.cta} href={t.href || "/contact_us/"}>
              {t.cta}
            </a>
          </div>
        ))}
      </div>

      <div className={styles.addOns}>
        <h3 className={styles.addOnsTitle}>Add-ons</h3>
        <table className={styles.table}>
          <tbody>
            {ADD_ONS.map(([name, what, price]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{what}</td>
                <td className={styles.addOnPrice}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={styles.note}>
        Prices exclude GST. Every paid licence includes two free test installs for your dev and staging servers;
        they show &ldquo;Test install&rdquo; and end with the licence. A paid licence keeps working for 14 days after it
        expires, so a late renewal doesn&apos;t take your agents offline. An evaluation ends on its last day.
      </p>
    </section>
  );
}

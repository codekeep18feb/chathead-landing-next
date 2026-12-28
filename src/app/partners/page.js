// The partner programme (LAND-98). This site has no sign-in, so people apply and work in the admin (AuthHandler
// partners.py, ADM-158). No commission rates here: they belong in the agreement each partner accepts.
import Link from "next/link";
import styles from "./Partners.module.css";
import Icon from "../components/shared/Icon";

// Until the admin with /partners/apply is live, people write to us. Then switch to the line below.
const APPLY = { href: "/contact_us", label: "Talk to us about partnering" };
// const APPLY = { href: "https://admin.sageion.com/partners/apply", label: "Apply to become a partner" };

const TYPES = [
  {
    icon: "fa-link",
    title: "Referral partner",
    text: "You know companies that make CRMs or business software. You introduce us, and we do the rest.",
    who: "Advisers, consultants, founders with a network",
    level: "Open to every partner",
  },
  {
    icon: "fa-diagram-project",
    title: "Solution partner",
    text: "You connect a customer's APIs, set up their skills and give first support. Your service fees are yours.",
    who: "Agencies, system integrators, freelancers",
    level: "For certified partners",
  },
  {
    icon: "fa-tags",
    title: "Reseller",
    text: "You sell and invoice Sageion yourself, in an industry or region we agree on.",
    who: "Software resellers, managed service providers",
    level: "For certified partners",
  },
  {
    icon: "fa-layer-group",
    title: "White label",
    text: "You offer agents to your customers under your own brand, with a contract made for it.",
    who: "Platforms with many software customers",
    level: "For certified partners, by contract",
  },
];

const STEPS = [
  ["Apply", "Tell us who you know and how you'd like to work. We read every application ourselves and answer within two business days."],
  ["Join", "Read and accept the partner agreement in the Sageion admin. You always see the version you accepted."],
  ["Build one agent", "Create an app, import an API and add a skill. Your own demo CRM is enough."],
  ["Get certified", "Show us your agent on a short call. From then on you can build for customers and resell."],
];

const FAIR = [
  ["Only one partner per customer", "The partner who brought the customer is the one who earns from it."],
  ["Your customer owns the account", "Every customer gets their own Sageion account. You work in it only when they invite you."],
  ["The same product for everyone", "Same features, same security and same data rules, with or without a partner."],
];

export default function PartnersPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.heroBadge}>Partner programme</span>
        <h1 className={styles.heroTitle}>
          Bring AI agents to the <span className={styles.highlight}>software companies you know</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Sageion turns a CRM&apos;s own APIs into an agent its customers can use. Introduce us, build the agents, or sell them
          as your own.
        </p>
        <Link href={APPLY.href} className={styles.primaryBtn}>
          {APPLY.label}
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="partner-types">
        <h2 id="partner-types" className={styles.sectionTitle}>
          Four ways to work with us
        </h2>
        <div className={styles.grid}>
          {TYPES.map((t) => (
            <article key={t.title} className={styles.card}>
              <Icon icon={t.icon} className={styles.icon} />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <p className={styles.who}>{t.who}</p>
              <span className={styles.level}>{t.level}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="partner-steps">
        <h2 id="partner-steps" className={styles.sectionTitle}>
          From first contact to certified
        </h2>
        <ol className={styles.steps}>
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className={styles.number} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="partner-rules">
        <h2 id="partner-rules" className={styles.sectionTitle}>
          Fair to you and to your customer
        </h2>
        <div className={styles.rules}>
          {FAIR.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaCard}>
        <h2>Have a company in mind already?</h2>
        <p>Tell us its name before you introduce us, so we can record it as yours.</p>
        <Link href={APPLY.href} className={styles.primaryBtn}>
          {APPLY.label}
        </Link>
      </section>
    </div>
  );
}

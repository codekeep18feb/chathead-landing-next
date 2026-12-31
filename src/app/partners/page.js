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
    title: "Referral Ally",
    text: "You know companies that make CRMs or business software. You introduce us, we do the rest, and we pay you when they buy.",
    who: "Advisers, consultants, founders with a network",
    level: "Open to every Ally",
  },
  {
    icon: "fa-diagram-project",
    title: "Solution Ally",
    text: "You connect a customer's APIs, set up their skills and support them. They pay you directly, at the price you agree.",
    who: "Agencies, system integrators, freelancers",
    level: "For certified Allies",
  },
  {
    icon: "fa-tags",
    title: "Reseller Ally",
    text: "You buy our plans at a partner price and sell them on, with your own price and invoice.",
    who: "Software resellers, managed service providers",
    level: "For certified Allies",
  },
  {
    icon: "fa-layer-group",
    title: "White-label Ally",
    text: "You offer agents inside your own product and under your own brand, with a contract made for it.",
    who: "Software platforms with many business customers",
    level: "For certified Allies, by contract",
  },
];

const STEPS = [
  ["Apply", "Tell us who you know and how you'd like to work. We read every application ourselves and answer within two business days."],
  ["Join", "Read and accept the partner agreement in the Sageion admin. You always see the version you accepted."],
  ["Build one agent", "Create an app, import an API and add a skill. Your own demo CRM is enough."],
  ["Get certified", "Show us your agent on a short call. From then on you can build for customers and resell."],
];

const FAIR = [
  ["Only one partner brings a customer", "The partner who brought the customer is the one we pay. It stays that way."],
  ["Your customer agrees first", "They confirm you in their own account and can end it at any time. You see that they are your customer, nothing else."],
  ["Your customer owns the account", "Every customer gets their own Sageion account. You work in it only when they invite you."],
  ["The same product for everyone", "Same features, same security and same data rules, with or without a partner."],
];

export default function PartnersPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.heroBadge}>Sageion Allies, our partner programme</span>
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
        <p className={styles.sectionNote}>Choose one or several. Many agencies introduce a customer and then set it up for them.</p>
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

// src/app/compare/page.js
import Link from "next/link";
import styles from "./compare.module.css";
import { COMPARISONS } from "./data";
import Matrix from "./Matrix";
import Cta from "./Cta";

export const metadata = {
  title: "Sageion alternatives compared: n8n, LangGraph, Intercom Fin, Voiceflow, Copilot Studio, Vercel AI SDK and more | Sageion",
  description:
    "How Sageion compares with building it yourself, agent frameworks, workflow engines, integration platforms, chat kits, bot builders and customer-service AI agents for putting AI agents inside restaurant and hospitality software.",
};

export default function ComparePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.badge}>Compare</span>
        <h1 className={styles.title}>
          Five projects, or <span className={styles.highlight}>one setup</span>
        </h1>
        <p className={styles.lead}>
          Putting AI agents inside your product usually means combining an agent framework, a
          workflow engine, an integrations layer and a chat front end, then building the glue and
          multi-tenancy yourself. Customer-service AI and bot builders cover part of it for one
          company's own support. Each of these tools is excellent at its own job. Here is an honest
          look, from their own documentation, at what each covers and what Sageion covers on its own.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>At a glance</h2>
        <p className={styles.sectionSub}>
          The jobs a restaurant or hospitality software company needs done to give its customers an
          AI assistant that actually runs operations.
        </p>
        <Matrix />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Side by side</h2>
        <p className={styles.sectionSub}>
          What each is great at, where Sageion is different, and when to use both.
        </p>
        <div className={styles.cards}>
          {COMPARISONS.map((c) => (
            <Link key={c.slug} href={`/compare/${c.slug}/`} className={styles.card}>
              <h3>Sageion vs {c.name}</h3>
              <p>{c.metaDescription}</p>
              <span className={styles.cardLink}>Read the comparison →</span>
            </Link>
          ))}
        </div>
      </section>

      <Cta />
    </div>
  );
}

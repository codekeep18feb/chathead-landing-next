// src/app/compare/page.js
import Link from "next/link";
import styles from "./compare.module.css";
import DevEffort from "../components/shared/DevEffort";
import { COMPARISONS } from "./data";
import Matrix from "./Matrix";
import Cta from "./Cta";

export const metadata = {
  title: "Sageion vs n8n, Intercom Fin, Agentforce and Rasa | Sageion",
  description:
    "Honest comparisons of Sageion with building it yourself, agent frameworks, bot builders and customer-service AI, from each product's own documentation.",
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
          multi-tenancy yourself. So some tools sell you the parts. Others are finished products built for another job, such as
          one company&apos;s own support desk or CRM. Sageion is the finished one that goes inside the
          product you sell. Each of these tools is excellent at its own job. Here is an honest
          look, from their own documentation, at what each covers and what Sageion covers on its own.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>At a glance</h2>
        <p className={styles.sectionSub}>
          What a software company needs before its customers can use an AI assistant that actually runs
          operations.
        </p>
        <Matrix />
      </section>

      <DevEffort page="runtime" />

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

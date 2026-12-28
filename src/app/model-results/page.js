// Model results customers shared and Sageion published (LAND-96, QRY-32, QRY-51).
import Link from "next/link";
import styles from "../compare/compare.module.css";
import Results from "./Results";

export const metadata = {
  title: "AI models measured in real use | Sageion",
  description:
    "How well and how fast AI models pick skills and answer with Sageion, measured on customers' own servers while people asked.",
  // Take this out, and add the page to sitemap.js and the footer, once results are published.
  robots: { index: false },
};

export default function ModelResultsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.badge}>AI models</span>
        <h1 className={styles.title}>
          Measured in <span className={styles.highlight}>real use</span>
        </h1>
        <p className={styles.lead}>
          Which model should run your agent, and on what hardware? These numbers come from Sageion on
          customers&apos; own servers, counted while people asked questions. The owners chose to share them.
        </p>
      </section>

      <Results />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How to read them</h2>
        <ul className={styles.sources}>
          <li>Reported by customers. Each result is sealed when it is measured, and we review it before we publish it.</li>
          <li>A started skill is not always the right one. Corrections by an admin and thumbs down from guests show the mistakes people noticed.</li>
          <li>Every business has different skills and questions, so test a model with your own before you switch.</li>
          <li>Tokens per second are shown when the model runs in llama.cpp. Other engines do not report them.</li>
          <li>
            Want to share yours? See <Link href="/documentation/on-prem/">the self-hosting docs</Link>.
          </li>
        </ul>
      </section>
    </div>
  );
}

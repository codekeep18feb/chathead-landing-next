// Model results customers shared and Sageion published (LAND-96, QRY-32, QRY-51).
import Link from "next/link";
import styles from "../compare/compare.module.css";
import Results from "./Results";

export const metadata = {
  title: "AI models measured in real use | Sageion",
  description:
    "How well and how fast AI models pick skills and answer with Sageion, measured at customers while people asked.",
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
          Which model should run your agent, and on what hardware? Customers tell us how a model did for them,
          counted while people asked questions. We check each report, and the approved ones are shown here together.
        </p>
      </section>

      <Results />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How to read them</h2>
        <ul className={styles.sources}>
          <li>Reported by customers. Sageion counts the numbers, nobody types them in, and we review each report before we publish it.</li>
          <li>A started skill is not always the right one. Corrections by an admin and thumbs down from guests show the mistakes people noticed.</li>
          <li>Every business has different skills and questions, so try a model with your own. You can switch back at any time, and your setup stays as it is.</li>
          <li>Tokens per second are shown when the model runs in llama.cpp. Other engines do not report them.</li>
          <li>
            Want to share yours? On Sageion Cloud (Runtime and Dedicated), open your profile page and switch on{" "}
            <strong>Your models in real use</strong>. Anyone else, <Link href="/contact_us">tell us</Link>.
          </li>
        </ul>
      </section>
    </div>
  );
}

// Model results customers shared and Sageion published (LAND-96, QRY-32, QRY-51).
import Link from "next/link";
import styles from "../compare/compare.module.css";
import Results, { Table } from "./Results";

export const metadata = {
  title: "AI models measured in real use | Sageion",
  description:
    "How well and how fast AI models pick skills and answer with Sageion, measured at customers while people asked.",
  // Take this out, and add the page to sitemap.js and the footer, once results are published.
  robots: { index: false },
};

// Our own runs of AIAgentHF_Query eval/intent (results/gpt-6-luna.json, tiered-2026-12-31.json). A question without a
// result counts as not handled, also when no skill was the right outcome.
const OWN_TESTS = [
  ["GPT-6 Luna", "At the provider (OpenAI)", "22 Dec 2026", "240 of 240", "0 of 96", "0", "1.2 s"],
  ["Built-in local model, for testing only (Qwen2.5 1.5B with e5-small)", "On-prem: Intel i5-12400, 4 cores, no internet needed", "31 Dec 2026", "188 of 240", "15 of 96", "0", "3.1 s"],
];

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

      <Table
        title="Our own tests"
        sub="Each row is one run on one system, with 240 questions we wrote for a restaurant, in 12 language versions. These are not customer reports, and the translations haven't been checked by native speakers. With your own skills or another model, your results can be totally different. The on-prem row is the small model that comes built in, for testing only. We keep changing the software, so these numbers will change too."
        heads={["Model", "Ran on", "Tested", "Handled correctly", "Started a skill when it shouldn't", "Gave no result", "Usual time to pick the skill"]}
        rows={OWN_TESTS}
      />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How to read customer reports</h2>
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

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

// Our own runs of AIAgentHF_Query eval/intent (results/gpt-6-luna.json, tiered-e5-qwen2.5-1.5b.json). A question without a
// result counts as not handled, also when no skill was the right outcome.
const OWN_TESTS = [
  ["GPT-6 Luna", "At the provider (OpenAI)", "240 of 240", "0 of 96", "0", "1.2 s"],
  ["Local models we ship (e5-small + Qwen2.5 1.5B)", "Raspberry Pi 5, no internet needed", "167 of 240", "3 of 96", "21", "7 s"],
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
        sub="240 test questions we wrote for a restaurant, in 12 language versions, December 2026. These are not customer reports. The translations haven't been checked by native speakers, and the software has changed since. Your results will differ."
        heads={["Model", "Ran on", "Handled correctly", "Started a skill when it shouldn't", "Gave no result", "Usual time to pick the skill"]}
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

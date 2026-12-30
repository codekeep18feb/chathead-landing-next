import Link from "next/link";
import page from "../page.module.css";
import AdminUi from "./HeroSection/AdminFeatures/AdminUi";
import SlideRow from "./shared/SlideRow";
import styles from "./ReaderQuestions.module.css";

/* What the CTO, the product owner and the support lead each ask first (LAND-91). Every answer is something the product does
   today, checked against the code and the docs; keep it in step with /security and "What it doesn't do today". */
const READERS = [
  {
    who: "The CTO asks",
    more: ["How your data is protected", "/security/"],
    questions: [
      ["Does the model see our users' tokens?", "No. Your server returns an encrypted token for the signed-in user. Sageion uses it to call your APIs, and the model never gets it."],
      ["What do we have to build?", "One script tag, one login endpoint, and signed user IDs. You add code to a workflow only when one of its steps has to wait."],
      ["What if we leave?", "Your users, records and rules never moved: they are still in your own systems, behind your own APIs. Your skills, API configs and chains fit in one setup file, so you can come back later or go on with Sageion on your own server."],
    ],
  },
  {
    who: "The product owner asks",
    more: ["See every capability", "/platform/"],
    questions: [
      ["Can an agent do something we did not plan?", "No. It can only run the actions you set up. A new skill also asks the user to confirm before it changes anything, unless you switch that off."],
      ["Can each customer have its own setup?", "Yes. Copy an app for the next customer and change only what differs. Each one has its own keys and usage records."],
      ["Can we change or stop one without a release?", "Yes. Steps, wording and screens are edited in the dashboard, and any skill can be switched off there."],
    ],
  },
  {
    who: "The support lead asks",
    more: ["What is kept, and for how long", "/security/"],
    questions: [
      ["A user says it went wrong. What happened?", "Paste the run's ID into Trace lookup on the Analytics page. You see its app and user, every step in order, the status your API answered with, and how long it took."],
      ["What does the user see when an API fails?", "The message you wrote for that answer. The agent does not invent a result, and the run is there to look up."],
      ["How long is a run kept?", "7 days when it succeeds, 30 days when it fails. What your APIs were sent and returned is recorded only if you turn that on."],
    ],
  },
];

export default function ReaderQuestions() {
  return (
    <section className={page.storySection} aria-labelledby="reader-questions">
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>Common questions</span>
        <h2 id="reader-questions" className={page.storyTitle}>
          What Did the Agent Do?{" "}
          <span className={page.storyHighlight}>You Can Look It Up.</span>
        </h2>
        <p className={page.storySubtitle}>
          Every run is recorded step by step. This one is waiting for a manager. Below it: what a CTO, a product owner and a
          support lead want to know first.
        </p>
      </div>

      <figure className={styles.picture}>
        <AdminUi name="trace" />
      </figure>

      <SlideRow label="Common questions" fit>
        {READERS.map(({ who, questions, more: [text, href] }) => (
          <div key={who} className={styles.reader}>
            <h3>{who}</h3>
            {questions.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <Link href={href}>{text} →</Link>
          </div>
        ))}
      </SlideRow>
    </section>
  );
}

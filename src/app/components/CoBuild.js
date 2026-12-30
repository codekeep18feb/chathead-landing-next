// The 14-Day Co-Build, a free POC on the visitor's own APIs (LAND-107): home page and /contact_us, where the "Book a Demo" links lead.
// The offer is the owner's (2026-12-31); keep it the same as in the sales decks. No field for a login here: a
// password never goes through a form or an email. "Account manager" is a feature of the Dedicated plan (/pricing).
import styles from "./CoBuild.module.css";

const STEPS = [
  {
    title: "You bring",
    points: ["A login to your sandbox, with test data", "A few of your APIs", "A workflow you have in mind, or we suggest some"],
  },
  {
    title: "Within 14 days, you see",
    points: ["A working POC, made for you", "Your own APIs at work", "How everything is wired"],
    main: true,
  },
  {
    title: "You like it?",
    points: ["One person from our team guides you", "We set it up live, with your team", "They stay until it is done"],
  },
];

export default function CoBuild() {
  return (
    <section id="co-build" className={styles.section} aria-labelledby="co-build-title">
      <h2 id="co-build-title" className={styles.title}>
        The 14-Day Co-Build. <span>A Free POC on Your Own APIs.</span>
      </h2>
      <p className={styles.lead}>Not our sample data. Your product, your APIs, your workflows. Free, with nothing to buy afterwards.</p>

      <ol className={styles.steps}>
        {STEPS.map((s, i) => (
          <li key={s.title} className={s.main ? `${styles.step} ${styles.main}` : styles.step}>
            <h3>
              <span className={styles.number} aria-hidden="true">{i + 1}</span>
              {s.title}
            </h3>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <a href="https://admin.sageion.com/schedule_demo" className={styles.button}>
        Book your free POC →
      </a>
      <p className={styles.note}>
        It starts with a short call. The 14 days count from the day your sandbox login works and we have your APIs. Please
        never send a password by form or email: we agree on a safe way on the call. For restaurant and hotel software today.
      </p>
    </section>
  );
}

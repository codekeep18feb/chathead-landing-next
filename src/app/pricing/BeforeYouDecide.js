// What whoever pays asks first, and how to compare Sageion with a team's own agent (LAND-108, from the sales deck).
// "You fill this in" is on purpose: we have no numbers for somebody else's team.
import styles from "./BeforeYouDecide.module.css";

const QUESTIONS = [
  ["Can we earn with it?", "Yes. Put it in your premium plan. You set the price, and we stay out of it."],
  ["Is there vendor lock-in?", "No. Switch it off any day and take your data export along."],
  ["What if Sageion stops one day?", "Your product runs on. Your APIs, your rules and your records stay with you."],
  ["What if we build our own later?", "Do. Run both side by side, and delete ours if yours wins."],
];

const SCORES = [
  ["Time to market", "First agent the same day your account is open"],
  ["Team effort", "A few lines of code, the rest in the dashboard"],
  ["Cost", "The prices on this page"],
  ["Scaling", "No cap on skills or workflows. In our cloud, we run it"],
  ["Result", "Your own users tell you"],
];

export default function BeforeYouDecide() {
  return (
    <section className={styles.section} aria-labelledby="before-you-decide">
      <h2 id="before-you-decide">Use Ours Today. Build Yours. Keep the Winner.</h2>
      <p className={styles.lead}>A customer can use Sageion now, while your own agent is built without pressure. Then compare.</p>

      <table className={styles.scores}>
        <thead>
          <tr><td /><th scope="col">Sageion</th><th scope="col">Your own agent</th></tr>
        </thead>
        <tbody>
          {SCORES.map(([what, ours]) => (
            <tr key={what}><th scope="row">{what}</th><td>{ours}</td><td className={styles.yours}>You fill this in</td></tr>
          ))}
        </tbody>
      </table>

      <dl className={styles.questions}>
        {QUESTIONS.map(([question, answer]) => (
          <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
        ))}
      </dl>
    </section>
  );
}

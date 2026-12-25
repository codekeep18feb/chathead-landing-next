// Why it is worth one try, on the main pages: one line for whoever decides (CTO, CEO, head of product),
// three facts for the developers, and an easy way to start (LAND-82). Every fact is something the product does today, checked against the docs.
import Link from "next/link";
import styles from "./DevEffort.module.css";

const FACTS = {
  platform: {
    title: "Your developers add a few lines, not a stack",
    lead: "You decide which of your APIs an agent may use and as whom, and you can switch any skill off in a click. Your team keeps working on your product.",
    items: [
      ["Paste your APIs", "As cURL or an OpenAPI file. No wrapper code, no new endpoints."],
      ["Add the chat once", "One script tag and one mount() call. Forms, tables and buttons come with it."],
      ["Change it without a deploy", "Steps, wording and screens are edited in the dashboard."],
    ],
  },
  solutions: {
    title: "Your backend stays as it is",
    lead: "Offer AI agents in the product you already sell, without rewriting it and without a separate project for every customer.",
    items: [
      ["Use the APIs you have", "The agent calls them the way your app does today."],
      ["Keep your rules", "Prices, stock and permissions are still decided by your code."],
      ["Copy, don't rebuild", "Copy an app for the next customer and change only what differs."],
    ],
  },
  pricing: {
    title: "What you save is developer time",
    lead: "Try it on one app for free. No card, and no agent team to hire first.",
    items: [
      ["No agent stack to host", "On Sageion Cloud we run the queues, sockets, models and updates."],
      ["No chat screens to build", "Forms, tables and buttons are drawn from your API's answers."],
      ["No forks per customer", "Each one gets its own setup from the dashboard."],
    ],
  },
  security: {
    title: "Secure without weeks of work",
    lead: "Your permissions stay in charge: an agent can only do what the signed-in user may do, and you can see every run.",
    items: [
      ["One login endpoint", "Your server returns an encrypted token, and Sageion acts as that user."],
      ["One line to sign an id", "signIdentity() in our Node package, or a short HMAC in any language."],
      ["Two endpoints for email codes", "Send a code, check a code. The chat does the rest."],
    ],
  },
  runtime: {
    title: "The code you don't write",
    lead: "See an agent working in your own product before you put a team on building the parts around it.",
    items: [
      ["Waiting", "A step pauses for a person or a slow job, and one resumeChain() call continues it."],
      ["Screens", "Answers arrive as forms, tables and buttons, with no front-end code."],
      ["Identity", "Every call runs as the signed-in user. The model never sees the token."],
    ],
  },
  workflows: {
    title: "Built in the dashboard, not in a sprint",
    lead: "Your team can change how an operation runs, or stop it, without waiting for a release.",
    items: [
      ["No code for quick APIs", "If your API answers right away, there is nothing to write."],
      ["One call when it waits", "When the manager approves, your backend calls resumeChain()."],
      ["Try it before you ship", "Preview what users will see for each answer your API can give."],
    ],
  },
  deployment: {
    title: "Easy on your developers, wherever it runs",
    lead: "Start in our cloud, or keep the data on your own servers. An on-prem trial is free for 30 days.",
    items: [
      ["Same work in both", "APIs, skills, chains and the chat are set up the same way."],
      ["One installer on-prem", "It asks for an address, an AI model and a licence, and writes the settings."],
      ["Copy-paste code", "Your admin panel shows the chat code with your address and keys filled in."],
    ],
  },
};

export default function DevEffort({ page }) {
  const { title, lead, items } = FACTS[page];
  return (
    <section className={styles.strip} aria-label="Why it is worth a try">
      <div className={styles.head}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.lead}>{lead}</p>
        <h3 className={styles.badge}>What your developers do</h3>
      </div>
      <ul className={styles.items}>
        {items.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <a href="https://demo.sageion.com/" target="_blank" rel="noopener noreferrer" className={styles.primary}>
          Try the live demo
        </a>
        <a href="https://admin.sageion.com/signup" className={styles.link}>
          Start free with one app
        </a>
        <Link href="/documentation/" className={styles.link}>
          Read the docs
        </Link>
      </div>
    </section>
  );
}

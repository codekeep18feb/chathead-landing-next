"use client";

/* "What do you want to know?" on the home page (LAND-108): the reader says who they are and gets their own few answers.
   Same answers as in the sales decks; every one is something the product does today. All three lists are in the HTML. */
import { useRef, useState } from "react";
import Link from "next/link";
import page from "../page.module.css";
import styles from "./ReaderPaths.module.css";

const PATHS = [
  {
    id: "ceo",
    who: "I run the business",
    role: "CEO",
    answers: [
      ["What does it cost?", "Free to try. Then a monthly plan in our cloud, or a yearly licence on your own servers.", ["See the prices", "/pricing/"]],
      ["Can we earn with it?", "Yes. Put it in your premium plan. You set the price, and we stay out of it.", ["Compare it with your own agent", "/pricing/"]],
      ["Is there vendor lock-in?", "No. Switch it off any day and take your data export along.", ["What stays with you", "/security/"]],
      ["What if Sageion stops one day?", "Your product runs on. Your APIs, your rules and your records stay with you.", ["Cloud or your own servers", "/deployment/"]],
    ],
  },
  {
    id: "cto",
    who: "I answer for the technology",
    role: "CTO",
    answers: [
      ["Do we have to rewrite anything?", "No. One login endpoint, and one callback for the steps that wait.", ["Why a runtime", "/why-runtime/"]],
      ["What about prompt injection?", "The AI only picks from the actions you set up. Your API still decides what each user may do.", ["How it is protected", "/security/"]],
      ["Do you capture our data?", "Not by default. We keep the chat your user saw, not the full API answer.", ["What is kept, and how long", "/security/"]],
      ["What if it gets something wrong?", "It can ask before it changes data, and you can switch any action off without a release.", ["How runs behave", "/crm-controlled-agent-runtime/"]],
    ],
  },
  {
    id: "dev",
    who: "I would build it",
    role: "Developer",
    answers: [
      ["What do I add to our product?", "One script tag, one mount() call and one endpoint that returns an encrypted token.", ["Read the docs", "/documentation/"]],
      ["How do I add an API?", "Paste it as cURL, or import an OpenAPI file. No wrapper code.", ["Read the docs", "/documentation/"]],
      ["What if a step takes hours?", "The run is saved. Your backend calls resumeChain() once, and it goes on.", ["Steps that wait", "/documentation#v2_chain_step_types"]],
      ["Do I build the screens?", "No. Forms, tables and buttons are drawn from your API's answer.", ["See the platform", "/platform/"]],
    ],
  },
];

export default function ReaderPaths() {
  const [open, setOpen] = useState("ceo");
  const tabs = useRef({});

  const move = (e) => {
    const at = PATHS.findIndex((p) => p.id === open);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: PATHS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const { id } = PATHS[(to + PATHS.length) % PATHS.length];
    setOpen(id);
    tabs.current[id].focus();
  };

  return (
    <section className={page.storySection} aria-labelledby="reader-paths">
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>In your words</span>
        <h2 id="reader-paths" className={page.storyTitle}>
          What Do You <span className={page.storyHighlight}>Want to Know?</span>
        </h2>
      </div>

      <div className={styles.tabs} role="tablist" aria-labelledby="reader-paths" onKeyDown={move}>
        {PATHS.map(({ id, who, role }) => (
          <button
            key={id}
            ref={(el) => { tabs.current[id] = el; }}
            type="button"
            role="tab"
            id={`path-${id}`}
            aria-controls={`answers-${id}`}
            aria-selected={open === id}
            tabIndex={open === id ? 0 : -1}
            onClick={() => setOpen(id)}
          >
            <strong>{role}</strong>
            <span>{who}</span>
          </button>
        ))}
      </div>

      {PATHS.map(({ id, answers }) => (
        <div key={id} id={`answers-${id}`} role="tabpanel" aria-labelledby={`path-${id}`} hidden={open !== id} className={styles.answers}>
          {answers.map(([question, answer, [text, href]]) => (
            <div key={question} className={styles.answer}>
              <h3>{question}</h3>
              <p>{answer}</p>
              <Link href={href}>{text} →</Link>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

// src/app/crm-controlled-agent-runtime/page.js — defines the category Sageion names itself by.
// Every product statement here is checked against the code (LAND-41); comparisons with other
// kinds of tools stay general, and the sourced, tool-by-tool detail lives on /compare.
import Link from "next/link";
import styles from "../why-runtime/WhyRuntime.module.css";
import DevEffort from "../components/shared/DevEffort";

const DEFINITION =
  "A CRM-Controlled Agent Runtime runs AI agents inside a vertical SaaS or CRM product. The product, not the model, decides what each agent may do, as which signed-in user, and through which of its APIs. The runtime runs the agents: it understands the request, calls those APIs, waits when the work waits, and shows the result as real screens.";

const CONTROLS = [
  {
    icon: "🪪",
    title: "Who: the signed-in user",
    body: "Agents act with the user's own access. Your login endpoint returns an encrypted token for that user, and the model never sees it.",
    note: "Your permissions stay the rules, because your APIs still check them.",
  },
  {
    icon: "🧰",
    title: "What: only the actions you set up",
    body: "You import your APIs from cURL or an OpenAPI file and chain them. The AI matches the request to one of those actions; it does not invent new ones.",
    note: "Each agent can be switched off, changed or removed from the dashboard.",
  },
  {
    icon: "⏳",
    title: "When: work that waits",
    body: "A step can wait for a manager or your back office. Your server resumes the run with resumeChain(), and the user sees the result in the same chat.",
    note: "You set how long each step may wait.",
  },
  {
    icon: "🖼️",
    title: "How it looks: screens from your data",
    body: "Results appear as tables, cards, forms and buttons built from your own API responses. A button on a row can start another API, chain or skill with that row's data.",
    note: "Screen templates are designed from a sample and can be reused.",
  },
  {
    icon: "🏢",
    title: "For whom: each of your customers",
    body: "Each customer gets its own app and keys, attaches only the shared setups it needs, and every run is recorded with its app and user.",
    note: "In our cloud or on your own servers.",
  },
];

const KINDS = [
  {
    kind: "Chatbot builder",
    decides: "Mostly answers questions; actions are add-ons",
    user: "Usually an anonymous visitor",
    waits: "Rarely",
    you: "Write content and flows",
  },
  {
    kind: "Agent framework",
    decides: "Whatever you code",
    user: "You build identity",
    waits: "You build state and resume",
    you: "Build and host the rest: UI, tenants, etc.",
  },
  {
    kind: "Workflow engine",
    decides: "The flows you code",
    user: "You pass identity through",
    waits: "Yes, durably",
    you: "Build the chat, screens and AI parts",
  },
  {
    kind: "CRM-Controlled Agent Runtime",
    decides: "Your product: only the actions you set up",
    user: "Acts as the signed-in user",
    waits: "Yes, and resumes in the same chat",
    you: "Add a script tag and a login endpoint",
    ours: true,
  },
];

const NOT = [
  "Not a chatbot. It does work in your product, not small talk on a website.",
  "No inbound channels: it does not answer WhatsApp, email or SMS. Users reach agents in your app's assistant; a backend API is on the way, and connectors can still send messages out.",
  "Not a model left to improvise. Every action it can take is one you configured.",
];

const FAQ = [
  {
    q: "Is Sageion a CRM-Controlled Agent Runtime?",
    a: "Yes. It is the name we give the category Sageion is built for: AI agents that act for your users inside your own product, under your product's control.",
  },
  {
    q: "Do I have to rebuild my product?",
    a: "No. You add one script tag to your app and one login endpoint on your server. Everything else is set up in the dashboard, using the APIs you already have.",
  },
  {
    q: "Does the AI decide what happens?",
    a: "It understands the request and picks one of the actions you set up. Which APIs run, in what order, with whose access, and what the user sees are all configured by you.",
  },
  {
    q: "How is this different from an agent framework?",
    a: "A framework gives you building blocks and leaves identity, waiting work, screens, tenants and hosting to you. A runtime arrives with those parts running.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DefinedTerm",
      name: "CRM-Controlled Agent Runtime",
      description: DEFINITION,
      url: "https://sageion.com/crm-controlled-agent-runtime/",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function CrmControlledAgentRuntimePage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className={styles.hero}>
        <div className={styles.badge}>📖 Definition</div>
        <h1 className={styles.heroTitle}>
          What Is a{" "}
          <span className={styles.highlight}>CRM-Controlled Agent Runtime?</span>
        </h1>
        <p className={styles.heroSubtitle}>{DEFINITION}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What the Product Controls</h2>
        <p className={styles.sectionSubtitle}>
          Five decisions stay with your product. The runtime carries them out.
        </p>

        <div className={styles.cardGrid}>
          {CONTROLS.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <p className={styles.cardNote}>{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How It Differs From What You Know</h2>
        <p className={styles.sectionSubtitle}>
          In general terms. For sourced, tool-by-tool detail, see{" "}
          <Link href="/compare/">how the alternatives compare</Link>.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Kind of tool</th>
                <th>Who decides the actions</th>
                <th>Whose identity</th>
                <th>Work that waits</th>
                <th>What you still do</th>
              </tr>
            </thead>
            <tbody>
              {KINDS.map((k) => (
                <tr key={k.kind}>
                  <td className={styles.aspectCell}>{k.kind}</td>
                  {[k.decides, k.user, k.waits, k.you].map((v, i) => (
                    <td key={i} className={k.ours ? styles.sageionCell : styles.frameworkCell}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What It Is Not</h2>
        <div className={styles.cardGrid}>
          {NOT.map((t) => (
            <div key={t} className={styles.card}>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Questions</h2>
        <div className={styles.cardGrid}>
          {FAQ.map(({ q, a }) => (
            <div key={q} className={styles.card}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <DevEffort page="runtime" />

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>See one running in your product</h2>
        <p className={styles.ctaSubtitle}>
          Start free: we usually open new accounts within 24 hours, and your
          first agent can be live the same day. Or book a call and we will walk
          through your own workflow.
        </p>
        <div className={styles.ctaButtons}>
          <a href="https://admin.sageion.com/signup" className={styles.primaryBtn}>
            Start free →
          </a>
          <a href="https://admin.sageion.com/schedule_demo" className={styles.secondaryBtn}>
            Book a call
          </a>
        </div>
      </section>
    </div>
  );
}

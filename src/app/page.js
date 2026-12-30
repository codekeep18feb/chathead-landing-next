"use client";

import React, { useState } from "react";
import Link from "next/link";
import HeroSectionPage from "./herosection/page";
import PricingPlansPage from "./components/HeroSection/PricingPlansPage";
import VideoModal from "./components/shared/VideoModal";
import { VIDEO_CATALOG } from "./components/shared/videoCatalog";
import SlideRow from "./components/shared/SlideRow";
import ProofSlot from "./components/shared/ProofSlot";
import StepShow from "./components/shared/StepShow";
import ProductClip from "./components/shared/ProductClip";
import OpenPanels from "./components/shared/OpenPanels";
import styles from "./page.module.css";
import {
  DeployAnywhereSection,
  GuestLanguagesSection,
  HospitalityPathSection,
} from "./components/HomeNewFeatures";
import { TrustBadgesSection } from "./components/TrustBadges";
import ReaderQuestions from "./components/ReaderQuestions";
import CoBuild from "./components/CoBuild";

/* ============================================================
   THE STORY (kept short on purpose; detail lives on /platform,
   /why-runtime and /compare):
   FOR / NOT FOR → SEE IT RUN (demo + recordings) → CO-BUILD (free POC on your APIs) → THE TRAP → SAME WORKFLOW, TWO WAYS → TWO PIECES OF
   CODE → ONE SETUP INSTEAD OF FIVE PROJECTS → HOW IT WORKS → PROOF

   Positioning (decided 2026-12-21): the buyer is the CTO / founder of a
   vertical SaaS or CRM. Restaurants and hotels are the worked example.
   Not a chatbot: agents act as the signed-in user, in the product's own
   assistant. Every claim here is backed by the code (see the docs).

   Length (LAND-62): long card lists are rows (SlideRow, OpenPanels), so there is more to see
   without a longer page. Add a card to a row before adding a section.
   ============================================================ */

/* ============================================================
   1. THE PROBLEM
   ============================================================ */

const FOR_YOU = [
  "You build vertical SaaS or a CRM, and your users need work done, not just answers.",
  "Agents must act as the signed-in user, through your own APIs and permissions.",
  "You serve many customers, and each one needs its own setup.",
];

const NOT_FOR_YOU = [
  "A website FAQ or support chatbot.",
  "Bots that answer WhatsApp, email or SMS. Your users reach agents in your app's assistant (a backend API is on the way); connectors can still send messages out while an agent runs.",
  "Letting a model improvise with your data. Every action is one you set up.",
];

const NIGHTMARE = [
  {
    icon: "🎬",
    title: "The demo works",
    body: "One API. One prompt. One happy meeting. Everyone agrees: ship it. Nobody asks who will keep it alive.",
    stat: "The calm before",
  },
  {
    icon: "🔐",
    title: "It has to act as the user",
    body: "Every call must run as the person signed in, and the model must never hold their token. Now security and compliance reviews reach every piece you stitched: its logs, its data, its vendors, etc.",
    stat: "Audits you own",
  },
  {
    icon: "⏳",
    title: "The work starts waiting",
    body: "A manager has to approve. A back office takes its time. So you save the paused run, wait, wake it, time it out, retry, etc. Quietly, you are now running a workflow engine.",
    stat: "State you own",
  },
  {
    icon: "🧩",
    title: "Every customer wants it different",
    body: "One wants an approval on every order. Another wants none. A third wants its own wording. Then each wants its own plan, allowance and limit, and someone must meter every run, enforce every cap and explain every bill. Each difference becomes a code change, a branch, a flag, etc.",
    stat: "Forks and meters you maintain",
  },
  {
    icon: "🖼️",
    title: "A message is not enough",
    body: "Users do not want a paragraph about their stock. They want the table. So you hand-code a screen for this API, another for that one, another for every error. HTML, CSS and JavaScript, stored somewhere, filled with live data, squeezed into a chat box. Then an API adds a field, and you code it all again.",
    stat: "A screen per API, forever",
  },
  {
    icon: "👆",
    title: "Then the screens must answer back",
    body: "Pick a row. Fill a field. Press approve. Every screen now needs inputs, checks, loading and error states, and a way to send the answer back to the exact run that is waiting for it.",
    stat: "Interactions you wire",
  },
  {
    icon: "🔀",
    title: "Then a button must start another flow",
    body: "\"Reorder\" should start a purchase. \"Refund\" should start a refund. Now a control in one flow must launch another, carry the data across, and still act as the same user.",
    stat: "Flows calling flows",
  },
  {
    icon: "📈",
    title: "The requests never stop",
    body: "Refunds, bookings, reports, a workflow nobody has imagined yet, etc. Each one is new code. Or you settle for less: one language, plain text, \"later\".",
    stat: "A backlog without end",
  },
  {
    icon: "🧱",
    title: "One wrong piece",
    body: "A framework changes direction, or cannot do what you now need. Migration means rewriting the glue, moving the data and testing every flow again, until the stack costs more than the feature earns.",
    stat: "Migrations you fund",
  },
  {
    icon: "🕳️",
    title: "The slow drain",
    body: "Some scenarios you never support. The rest you patch. Every template that pours live data into HTML is one missed escape away from a cross-site scripting hole. The work never ends, and the product your customers actually pay for waits in the next room.",
    stat: "Your core business, on hold",
    finale: true,
  },
];


const RESCUE = [
  "Acting as each signed-in user",
  "Work that waits and resumes",
  "Asking the user to confirm before data changes (on for new skills)",
  "Per-customer setups",
  "Every run recorded per app and user",
  "Screens drawn from your data, no front-end code",
  "Reusable screen templates and form components",
  "Buttons that start another API, chain or skill",
  "Answers in your users' languages",
  "Nothing to host, etc.",
];



/* Same workflow, two ways. Jobs, not brand names. The Sageion steps are
   what the product does today (bulk import, login server, Canvas View,
   Manual step + resumeChain, Preview Tester, mount/updateUid). */

const DIY_STEPS = [
  "Pick a model and an agent framework, then describe each API as a tool in code.",
  "Build auth that passes each user's token to every call without showing it to the model.",
  "Chain the three calls, carry fields from one into the next and branch on the answers.",
  "Save the paused run during approval, build a callback that resumes it, add timeouts, retries, etc.",
  "Build the approval screen or email and connect it to that callback.",
  "Build the chat UI: streaming, forms, tables, buttons, languages, mobile, etc.",
  "Keep separate keys, settings and overrides for every customer.",
  "Host and run it all: queues, workers, sockets, monitoring, model costs, etc. Then maintain it.",
];

const SAGEION_STEPS = [
  "Paste your three API calls as cURL, or import an OpenAPI file.",
  "Register your login endpoint once. It returns an encrypted token for any user.",
  "Add the steps in the dashboard: stock check, purchase order, then a Manual approval step.",
  "Design what users see for each answer in the Preview Tester. No front-end code.",
  "When the manager approves, your backend calls resumeChain().",
  "Add the assistant: mount() once, updateUid() when someone signs in.",
];

const FRONTEND_CODE = `<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>
<script>
  const sageion = window.sageion_os.mount({
    appId: "your_app_id",
    apiKey: "YOUR_CLIENT_SECRET",
    region: "US",
    match: "/",
  });
  // whenever the signed-in user changes (user_hash: signIdentity(user.id) on your server):
  sageion.updateUid(user ? user.id : null, user ? { userHash: user.user_hash } : undefined);
</script>`;

const BACKEND_CODE = `const { encryptToken } = require("@sageion/node");

// Your login server, registered once in the dashboard.
// Sageion calls it to act as a user.
app.post("/auth/client-user-token", (req, res) => {
  // check client_id and client_secret first
  const jwt = issueYourJwt(req.body.user_id);
  res.json({ token: encryptToken(jwt) });
});`;


/* The code a customer writes per workflow, and only when a step has to wait. Same calls as the
   docs (backendIntegration.js), which hold the full example. */
const WAIT_CODE = `// your approval API keeps the ticket
const ticket = getCorrelationId(req);`;

const RESUME_CODE = `// the manager said yes
resumeChain(ticket, 200, { approved: true });`;

/* How a step can run: the same choice as "How should this step run?" in the admin's chain editor. */
const STEP_KINDS = [
  ["⚡ Normal", "Your API answers right away.", "No Sageion code."],
  ["⏱️ Async", "Your backend finishes the job later.", "One switch, and one callback."],
  ["✋ Manual", "A person decides outside the chat.", "One tick, after an async step."],
];

/* ============================================================
   2. ONE SETUP INSTEAD OF FIVE PROJECTS
   Jobs, not brand names: the named comparison lives on /compare.
   ============================================================ */

const ALL_IN_ONE = [
  {
    icon: "🧠",
    title: "Agent logic",
    body: "Understands what the user wants and picks the right action from the ones you have set up. The AI never makes up prices, stock or order status.",
    otherwise: "an agent framework",
    examples: [
      { name: "LangGraph", href: "/compare/langgraph/" },
      { name: "CrewAI" },
      { name: "Vercel AI SDK", href: "/compare/vercel-ai-sdk/" },
    ],
  },
  {
    icon: "🔗",
    title: "Your APIs as actions",
    body: "Import your product's APIs (orders, bookings, inventory, billing, etc.) from cURL or an OpenAPI spec. Your authentication and business rules stay in your systems.",
    otherwise: "a tool-integration layer",
    examples: [{ name: "Composio", href: "/compare/build-it-yourself/" }, { name: "MCP servers" }],
  },
  {
    icon: "⏳",
    title: "Multi-step operations",
    body: "Run several APIs in order, pick the next step by the status each one returns, wait for a person or your back end, then carry on in the same chat. You set how long each step may wait.",
    otherwise: "a workflow engine",
    examples: [
      { name: "n8n", href: "/compare/n8n/" },
      { name: "Temporal", href: "/compare/build-it-yourself/" },
    ],
  },
  {
    icon: "💬",
    title: "The assistant your users see",
    body: "A ready-made assistant for your app. It knows who is signed in, asks for missing details in a form, shows results as tables and cards, and answers in your users' languages.",
    otherwise: "a front end you build yourself",
    examples: [
      { name: "CopilotKit", href: "/compare/copilotkit/" },
      { name: "OpenAI ChatKit", href: "/compare/copilotkit/" },
    ],
  },
  {
    icon: "🏢",
    title: "Ready for all your customers",
    body: "Copy an app for each new customer. Each has its own keys and usage records, and attaches only the shared setups it needs. Run it in our cloud or on your own servers.",
    otherwise: "multi-tenant infrastructure you build",
    examples: [{ name: "keys, settings and usage per customer" }],
  },
  {
    icon: "🎛️",
    title: "Control without a deploy",
    body: "Switch an agent off, change a step or tailor a customer's setup from the dashboard. Your code stays as it is.",
    otherwise: "a code change and a release",
  },
];

/* ============================================================
   3. HOW IT WORKS
   ============================================================ */

const HOW_IT_WORKS = [
  {
    step: "Understand",
    body: "The AI reads the request, in English or another language you turn on, and matches it to one of the actions you have set up.",
    clip: "prefilled-form",
    caption: "The description and time come from the message. Only the picture is missing.",
  },
  {
    step: "Run",
    body: "Sageion calls your APIs in order and follows the path you set for each status your APIs return.",
    clip: "step-run",
    caption: "One request, and your APIs are called one after another.",
  },
  {
    step: "Show",
    body: "Results come back as forms, tables, cards and buttons built from your own data, not as made-up text.",
    clip: "list-cards",
    caption: "One API answer, one card for each record.",
  },
  {
    step: "Wait and resume",
    body: "When a step needs a person or a slow system, the operation waits and picks up exactly where it left off.",
    clip: "step-wait",
    caption: "The manager approves on another page, and the chat carries on.",
  },
];

/* ============================================================
   5. PRODUCT DEMOS
   ============================================================ */

/* `id` is the video in videoCatalog.js, `clip` the silent preview in public/clips. */
const VIDEO_TILES = [
  {
    id: "form-generation",
    clip: "prefilled-form",
    label: "Forms That Are Half Filled Already",
    blurb: "The user says what they need. The form keeps what they told it and asks only for the rest.",
  },
  {
    id: "screen-gen",
    clip: "design-screen",
    label: "Screens You Design, Not Code",
    blurb: "Turn an API answer into a card, add buttons, and it shows up like that in the chat.",
  },
  {
    id: "card-buttons",
    clip: "card-buttons",
    label: "Buttons That Call Your API",
    blurb: "Approve or reject right on the card. One click calls your API as the signed-in user.",
  },
  {
    id: "webhook-async",
    clip: "chain-approval",
    label: "Several Steps, One Human Approval",
    blurb: "It checks, creates, then waits for a manager. The answer comes back in the same chat.",
  },
  {
    id: "create-record",
    clip: "create-record",
    label: "Create a Record From One Sentence",
    blurb: "Every detail is read from the sentence, and the user checks it before anything is saved.",
  },
  {
    id: "your-rules",
    clip: "your-rules",
    label: "Your Rules Have the Last Word",
    blurb: "When your API says no, the chat passes on that answer, in your own words.",
  },
  {
    id: "list-cards",
    clip: "list-cards",
    label: "Lists as Cards, Not Paragraphs",
    blurb: "Ask for your records and get one tidy card for each, built from your API's own data.",
  },
];

/* ============================================================
   6. WHAT IT NEEDS, AND WHAT IT DOESN'T DO
   Limits a buyer would otherwise find in the docs or after signing up. Keep them true: each one
   is checked against the product (LAND-79). Remove one only when the product changes.
   ============================================================ */

const NEEDS = [
  "APIs that already do the work. Sageion calls them; it doesn't replace them.",
  "A developer for the first setup: one script tag, one login endpoint, and signed user IDs.",
  "Your API to make the decisions. A workflow picks its next step from the status your API returns, for example 200 or 409.",
  "An account from us, usually within 24 hours. New apps are set up for restaurants and hotels today.",
];

const LIMITS = [
  "No automatic retries inside a workflow. You choose what happens when an API fails.",
  "Messages to Slack, Sheets and other connectors run in the background. If one fails, the workflow carries on without it.",
  "A fully local AI model is slow on a small server, and you write its skills by hand. Use a cloud model for the jobs where that matters.",
  "Agents start from a user's message, not on a schedule or from your server yet.",
];

/* The preview plays once when it comes into view, and again on hover. A click opens the video. */
function VideoTile({ tile, onOpen }) {
  const [replay, setReplay] = useState(0);
  const again = () => setReplay((n) => n + 1);

  return (
    <button type="button" className={styles.videoTile} onClick={onOpen} onMouseEnter={again} onFocus={again}>
      <div className={styles.videoTileThumb}>
        <ProductClip name={tile.clip} className={styles.videoTileClip} replay={replay} />
      </div>

      <div className={styles.videoTileBody}>
        <h3>{tile.label}</h3>

        <p>{tile.blurb}</p>

        <span className={styles.videoTileCta}>
          <span aria-hidden="true">▶</span> Watch with sound · {VIDEO_CATALOG[tile.id].duration}
        </span>
      </div>
    </button>
  );
}

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
  };

  return (
    <div className="body_contnet_section">
      {/* ============================================================
          1. HERO
          ============================================================ */}

      <HeroSectionPage />

      {/* ============================================================
          1b. WHO IT IS FOR, AND WHO IT IS NOT FOR
          ============================================================ */}

      <section className={styles.storySection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Is this for you?</span>
          <h2 className={styles.storyTitle}>
            Not a Chatbot.
            <br />
            <span className={styles.storyHighlight}>
              Agents That Get Work Done Inside Your Product.
            </span>
          </h2>
          <p className={styles.storySubtitle}>
            We call it a{" "}
            <Link href="/crm-controlled-agent-runtime/">
              <strong>CRM-Controlled Agent Runtime</strong>
            </Link>
            : your
            product decides what each agent may do, as which signed-in user,
            through which of your APIs. Sageion runs the agents. They can only
            take the actions you set up, with that user&apos;s own access.
          </p>
        </div>

        <SlideRow label="Who Sageion is for" fit>
          <div className={`${styles.fitCol} ${styles.fitColYes}`}>
            <h3>Sageion is for you if</h3>
            <ul>
              {FOR_YOU.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.fitCol} ${styles.fitColNo}`}>
            <h3>Look elsewhere if you want</h3>
            <ul>
              {NOT_FOR_YOU.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </SlideRow>
      </section>

      {/* ============================================================
          1b. SEE IT RUN: THE LIVE DEMO AND THE RECORDINGS
          ============================================================ */}

      <section className={styles.videoStripSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>See It Run</span>

          <h2 className={styles.storyTitle}>
            Don&apos;t Take Our Word for It.{" "}
            <span className={styles.storyHighlight}>Try to Break It.</span>
          </h2>

          <p className={styles.storySubtitle}>
            A live restaurant CRM with agents working in it, and short clips
            of real runs: forms, cards, buttons and approvals. No mock-ups.
          </p>
        </div>

        <SlideRow label="The live demo and recordings" size="wide">
            <a
              href="https://demo.sageion.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.demoCard}
            >
              <div className={styles.demoCardGlow} />
              <div className={styles.demoCardContent}>
                <div className={styles.demoCardIcon}>🚀</div>
                <h3>Explore the Live Demo</h3>
                <p>
                  Ask for a stock check, raise a purchase order, approve it as
                  the manager, and inspect every API call behind it.
                </p>
                <span className={styles.demoCardBtn}>
                  Open the demo <span>→</span>
                </span>
              </div>
            </a>
            {VIDEO_TILES.map((tile) => (
              <VideoTile key={tile.id} tile={tile} onOpen={() => openVideoModal(tile.id)} />
            ))}
        </SlideRow>

        <div className={styles.compareCta}>
          <Link href="/platform" className={styles.compareCtaLink}>
            Explore all capabilities →
          </Link>
        </div>
      </section>

      <CoBuild />

      <ProofSlot
        title="Proof from customers"
        needs={[
          "One quote: name, role, company, photo, and their written OK",
          "Three to six customer logos, with permission",
          "One measured number: before and after, and how it was measured",
          "One short story: their product, the first agent, the days it took",
        ]}
      />

      {/* ============================================================
          2. THE PROBLEM → THE SOLUTION
          ============================================================ */}

      <section className={styles.storySection}>
        {/* THE PROBLEM */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>🕯️ A horror story in ten chapters</span>

          <h2 className={styles.storyTitle}>
            Building Your Own Agent Stack.
            <br />
            <span className={styles.storyHighlight}>
              It Starts So Well.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Building an agent is the easy part. Keeping it running, safe and
            growing is where the story turns.
          </p>
        </div>

        <SlideRow label="The horror story" unit="chapters" wrapClass={styles.horrorRow}>
          {NIGHTMARE.map((item, i) => (
            <div
              key={i}
              className={`${styles.storyCard} ${styles.horrorCard} ${
                item.finale ? styles.horrorFinale : ""
              }`}
              style={{ "--dread": i / (NIGHTMARE.length - 1) }}
            >
              <span className={styles.horrorChapter}>
                {item.finale ? "The end" : `Chapter ${i + 1}`}
              </span>
              <div className={styles.storyIcon}>{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.body}</p>

              <div className={styles.storyStat}>❌ {item.stat}</div>
            </div>
          ))}
        </SlideRow>

        {/* THE RESCUE */}

        <div className={styles.rescueCard}>
          <div className={styles.rescueShield} aria-hidden="true">
            🛡️
          </div>
          <div className={styles.rescueBody}>
            <span className={styles.rescueKicker}>Then the knight arrives</span>
            <h3>Sageion: the hard chapters, already handled, in one package.</h3>
            <p>
              The table is drawn from your own API response: the first screen
              is designed for you from a sample, and a saved screen can be
              reused by the next skill. The button on each row already knows
              its next move: another API, another chain,
              another skill, carrying that row with it. Unpack it in a day,
              shape it from a dashboard, and change, switch off or remove any
              agent later without touching your code.
            </p>
            <p className={styles.rescueRare}>
              Screens, actions, flows that start flows, identity, languages,
              etc., all in one place: rarely built in anywhere.{" "}
              <Link href="/compare/">See how the alternatives compare →</Link>
            </p>
            <ul>
              {RESCUE.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* TRANSITION */}

        <div className={styles.storyPivot}>
          <span className={styles.storyPivotLine} />
          <span className={styles.storyPivotText}>
            The same workflow, built two ways.
          </span>
          <span className={styles.storyPivotLine} />
        </div>

        {/* SAME WORKFLOW, TWO WAYS */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>One example of many</span>
          <h2 className={styles.storyTitle}>
            Check Stock, Raise a Purchase Order,
            <br />
            <span className={styles.storyHighlight}>
              Wait for the Manager&apos;s Approval.
            </span>
          </h2>
          <p className={styles.storySubtitle}>
            Refunds, bookings, reports, onboarding, etc. follow the same
            pattern. Here is what this one takes.
          </p>
        </div>

        <SlideRow label="The same workflow, two ways" fit unit="ways">
          <div className={styles.waysCol}>
            <h3>Stitching it together yourself</h3>
            <ol>
              {DIY_STEPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
          <div className={`${styles.waysCol} ${styles.waysColGood}`}>
            <h3>With Sageion</h3>
            <ol>
              {SAGEION_STEPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
        </SlideRow>

        <p className={styles.waysFoot}>
          After launch, yours is a codebase to maintain. Ours is a dashboard:
          change a step, tailor it per customer or switch the agent off,
          without a deploy.
        </p>

        {/* TWO PIECES OF CODE */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>For your developers</span>
          <h2 className={styles.storyTitle}>
            Set It Up Once.
            <br />
            <span className={styles.storyHighlight}>Then Code Only What Has to Wait.</span>
          </h2>
          <p className={styles.storySubtitle}>
            One script tag and one login endpoint, written once for all your
            agents. Your server also signs each user's ID: accept only signed
            IDs, and nobody can pose as someone else. APIs that answer right away need no Sageion code at all. You
            add a line only when a step waits for a person or a slow job.
          </p>
        </div>

        <SlideRow label="The code you write once" fit>
          <figure className={styles.codeCard}>
            <figcaption>Once, in your app</figcaption>
            <pre>
              <code>{FRONTEND_CODE}</code>
            </pre>
          </figure>
          <figure className={styles.codeCard}>
            <figcaption>Once, on your server</figcaption>
            <pre>
              <code>{BACKEND_CODE}</code>
            </pre>
          </figure>
        </SlideRow>

        <figure className={styles.resumeCard}>
          <figcaption>
            Only when a step has to wait
          </figcaption>
          <div className={styles.resumeFlow}>
            <pre>
              <code>{WAIT_CODE}</code>
            </pre>
            <span className={styles.resumeWait}>⏳ It waits as long as you allow</span>
            <pre>
              <code>{RESUME_CODE}</code>
            </pre>
          </div>
        </figure>

        <div className={styles.stepKinds}>
          <h3>How should each step run? You choose.</h3>
          <ul>
            {STEP_KINDS.map(([name, when, effort]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{when}</span>
                <small>{effort}</small>
              </li>
            ))}
          </ul>
          <Link href="/documentation#v2_chain_step_types">
            Which one fits my workflow? →
          </Link>
        </div>

        <div className={styles.compareCta}>
          <Link href="/documentation/" className={styles.compareCtaLink}>
            Read the integration guide →
          </Link>
        </div>

        {/* ONE SETUP INSTEAD OF FIVE PROJECTS */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>One setup instead of five projects</span>

          <h2 className={styles.storyTitle}>
            Everything You Would Otherwise Stitch Together.
            <br />
            <span className={styles.storyHighlight}>Ready Out of the Box.</span>
          </h2>

          <p className={styles.storySubtitle}>
            Putting AI agents into a product usually means an agent framework, a
            workflow engine, an integrations layer, a chat front end, etc., plus
            the glue and the upkeep. Sageion packs each of those jobs into one
            platform you set up from a dashboard, and change piece by piece.
          </p>
        </div>

        <OpenPanels
          label="What comes in one setup"
          items={ALL_IN_ONE.map((item) => ({
            ...item,
            foot: (
              <>
                <div className={styles.storyStat}>Instead of {item.otherwise}</div>
                {item.examples && (
                  <p className={styles.stitchExamples}>
                    e.g.{" "}
                    {item.examples.map((ex, k) => (
                      <React.Fragment key={ex.name}>
                        {k > 0 && ", "}
                        {ex.href ? <Link href={ex.href}>{ex.name}</Link> : ex.name}
                      </React.Fragment>
                    ))}
                    , etc.
                  </p>
                )}
              </>
            ),
          }))}
        />

        <div className={styles.compareCta}>
          <Link href="/compare" className={styles.compareCtaLink}>
            See how Sageion compares with the tools you know →
          </Link>
        </div>
      </section>

      {/* ============================================================
          3. HOW IT WORKS
          ============================================================ */}

      <section className={styles.proofSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>How It Works</span>

          <h2 className={styles.storyTitle}>
            The Model Understands What the User Wants.
            <br />
            <span className={styles.storyHighlight}>
              Your Rules Control What Happens Next.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            AI is used for understanding language. Real business actions run
            through the operations, APIs and rules you define.
          </p>
        </div>

        <StepShow label="How it works" steps={HOW_IT_WORKS} />

        <div className={styles.compareCta}>
          <Link href="/why-runtime" className={styles.compareCtaLink}>
            For engineers: what runs where, and why →
          </Link>
        </div>
      </section>

      {/* ============================================================
          6b. DEPLOY ANYWHERE: CLOUD / ON-PREM / HYBRID
          ============================================================ */}

      <GuestLanguagesSection />

      <DeployAnywhereSection />

      <TrustBadgesSection />

      <HospitalityPathSection />

      <PricingPlansPage />

      <ReaderQuestions />

      {/* WHAT IT NEEDS, AND WHAT IT DOESN'T DO */}

      <section id="needs-and-limits" className={styles.storySection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Before you sign up</span>
          <h2 className={styles.storyTitle}>
            What You Need,{" "}
            <span className={styles.storyHighlight}>and What It Doesn&apos;t Do.</span>
          </h2>
          <p className={styles.storySubtitle}>
            Better to know now than after you build on it.
          </p>
        </div>

        <SlideRow label="What you need and the limits" fit>
          <div className={`${styles.fitCol} ${styles.fitColYes}`}>
            <h3>What you bring</h3>
            <ul>
              {NEEDS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.fitCol} ${styles.fitColNo}`}>
            <h3>What it doesn&apos;t do today</h3>
            <ul>
              {LIMITS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </SlideRow>
      </section>

      {/* ============================================================
          8. FINAL CTA
          ============================================================ */}

      <section className={styles.finalCtaSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Ready to Ship?</span>

          <h2 className={styles.storyTitle}>
            Stop Building AI Infrastructure.
            <br />
            <span className={styles.storyHighlight}>
              Start Shipping AI Features.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Keep your backend. Connect your APIs. Ask for an account and we
            usually open it within 24 hours; your first agent can be live the
            same day. New apps are set up for restaurants and hotels today.
          </p>
        </div>

        <div className={styles.finalCtaRow}>
          <button
            className={styles.finalCtaPrimary}
            onClick={() => (window.location.href = "/pricing")}
          >
            Start Free →
          </button>

          <button
            className={styles.finalCtaSecondary}
            onClick={() => openVideoModal("api-chaining")}
          >
            ▶ Watch Demo
          </button>

          <a
            className={styles.finalCtaTertiary}
            href="https://demo.sageion.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Break the Demo →
          </a>
        </div>
      </section>

      {/* ============================================================
          9. ROADMAP
          ============================================================ */}

      {/* <RoadmapNextPage /> */}

      {/* ============================================================
          VIDEO MODAL
          ============================================================ */}

      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />
    </div>
  );
}

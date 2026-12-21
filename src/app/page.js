"use client";

import React, { useState } from "react";
import Link from "next/link";
import HeroSectionPage from "./herosection/page";
import PricingPlansPage from "./components/HeroSection/PricingPlansPage";
import VideoModal from "./components/shared/VideoModal";
import { VIDEO_CATALOG } from "./components/shared/videoCatalog";
import styles from "./page.module.css";
import {
  DeployAnywhereSection,
  GuestLanguagesSection,
  HospitalityPathSection,
} from "./components/HomeNewFeatures";
import { TrustBadgesSection } from "./components/TrustBadges";

/* ============================================================
   THE STORY (kept short on purpose; detail lives on /platform,
   /why-runtime and /compare):
   FOR / NOT FOR → THE TRAP → SAME WORKFLOW, TWO WAYS → TWO PIECES OF
   CODE → ONE SETUP INSTEAD OF FIVE PROJECTS → HOW IT WORKS → PROOF

   Positioning (decided 2026-12-21): the buyer is the CTO / founder of a
   vertical SaaS or CRM. Restaurants and hotels are the worked example.
   Not a chatbot: agents act as the signed-in user, in the product's own
   assistant. Every claim here is backed by the code (see the docs).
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
    icon: "🔐",
    title: "Acting as the user",
    body: "The agent must call your APIs as the signed-in user, never with a shared admin key, and the model must never see or forge a token. That is auth plumbing you write, review and audit.",
    stat: "Security you own",
  },
  {
    icon: "⏳",
    title: "Work that waits",
    body: "Approvals and slow back-office jobs mean saving a paused run, resuming it when an answer arrives and timing it out when none does. That is a workflow engine you build and run.",
    stat: "State you own",
  },
  {
    icon: "🧩",
    title: "Every customer is different",
    body: "One customer wants a manager's approval on every order, another wants none. Without a control layer, every difference becomes a code change, a branch or a flag.",
    stat: "Forks you maintain",
  },
  {
    icon: "🔄",
    title: "Every change ships as code",
    body: "A new workflow, a new field, an agent to switch off before the weekend: each one is a ticket, a review and a deploy, for as long as the product lives.",
    stat: "A backlog that never ends",
  },
];

/* Same workflow, two ways. Jobs, not brand names. The Sageion steps are
   what the product does today (bulk import, login server, Canvas View,
   Manual step + resumeChain, Preview Tester, mount/updateUid). */

const DIY_STEPS = [
  "Pick a model and an agent framework, then describe each API as a tool in code.",
  "Build auth that passes each user's token to every call without showing it to the model.",
  "Chain the three calls, carry fields from one into the next and branch on the answers.",
  "Save the paused run during approval, build a callback that resumes it, add timeouts and retries.",
  "Build the approval screen or email and connect it to that callback.",
  "Build the chat UI: streaming, forms, tables, buttons, languages, mobile.",
  "Keep separate keys, settings and overrides for every customer.",
  "Host and run it all: queues, workers, sockets, monitoring, model costs. Then maintain it.",
];

const SAGEION_STEPS = [
  "Paste your three API calls as cURL, or import an OpenAPI file.",
  "Register your login endpoint once. It returns an encrypted token for any user.",
  "Draw the chain in Canvas View: stock check, purchase order, then a Manual approval step.",
  "Design what users see for each answer in the Preview Tester. No front-end code.",
  "When the manager approves, your backend calls resumeChain().",
  "Add the assistant: mount() once, updateUid() when someone signs in.",
];

const FRONTEND_CODE = `<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>
<script>
  const sageion = window.sageion_os.mount({
    appId: "your_app_id",
    apiKey: "YOUR_AUTH_KEY",
    region: "US",
    match: "/",
  });
  // whenever the signed-in user changes:
  sageion.updateUid(user ? user.id : null);
</script>`;

const BACKEND_CODE = `const { encryptToken } = require("@sageion/node");

// Your login server, registered once in the dashboard.
// Sageion calls it to act as a user.
app.post("/auth/client-user-token", (req, res) => {
  // check client_id and client_secret first
  const jwt = issueYourJwt(req.body.user_id);
  res.json({ token: encryptToken(jwt) });
});`;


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
  },
  {
    icon: "🔗",
    title: "Your APIs as actions",
    body: "Import your product's APIs from cURL or an OpenAPI spec. Your authentication and business rules stay in your systems.",
    otherwise: "a tool-integration layer",
  },
  {
    icon: "⏳",
    title: "Multi-step operations",
    body: "Run several APIs in order, branch on their answers, wait for a person or your back end, then carry on in the same chat. You set how long each step may wait.",
    otherwise: "a workflow engine",
  },
  {
    icon: "💬",
    title: "The assistant your users see",
    body: "A ready-made assistant for your app. It knows who is signed in, asks for missing details in a form, shows results as tables and cards, and answers in your users' languages.",
    otherwise: "a front end you build yourself",
  },
  {
    icon: "🏢",
    title: "Ready for all your customers",
    body: "Each customer gets its own app, keys and usage records, and attaches only the shared setups it needs. Run it in our cloud or on your own servers.",
    otherwise: "multi-tenant infrastructure you build",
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
    body: "The AI reads the request, in any language, and matches it to one of the actions you have set up.",
  },
  {
    step: "Run",
    body: "Sageion calls your APIs in order and follows the path your rules set, based on what your APIs actually answer.",
  },
  {
    step: "Show",
    body: "Results come back as forms, tables, cards and buttons built from your own data, not as made-up text.",
  },
  {
    step: "Wait and resume",
    body: "When a step needs a person or a slow system, the operation waits and picks up exactly where it left off.",
  },
];

/* ============================================================
   5. PRODUCT DEMOS
   ============================================================ */

const VIDEO_TILES = [
  {
    id: "api-chaining",
    label: "Multi-Step Operations",
    blurb:
      "Connect your business APIs and run multi-step operations, set up from the dashboard.",
    available: true,
    duration: "2:27",
  },
  {
    id: "webhook-async",
    label: "Approvals That Wait",
    blurb: "An operation waits for a manager's approval, then carries on where it left off.",
    available: true,
    duration: "9:29",
  },
  {
    id: "form-generation",
    label: "Generative Forms",
    blurb: "Create interactive, pre-filled customer forms using backend data.",
    available: false,
    duration: "—",
  },
];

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
        </div>

        <div className={styles.fitGrid}>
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
        </div>
      </section>

      {/* ============================================================
          2. THE PROBLEM → THE SOLUTION
          ============================================================ */}

      <section className={styles.storySection}>
        {/* THE PROBLEM */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>🎯 The Trap</span>

          <h2 className={styles.storyTitle}>
            Building an Agent Is the Easy Part.
            <br />
            <span className={styles.storyHighlight}>
              Keeping It Running Is the Trap.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            A demo that calls one API comes together quickly. A product your
            customers rely on needs the user's identity, work that waits,
            screens with real data and a different setup for every customer,
            and then someone has to keep all of it running.
          </p>
        </div>

        <div className={styles.storyGrid}>
          {NIGHTMARE.map((item, i) => (
            <div key={i} className={styles.storyCard}>
              <div className={styles.storyIcon}>{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.body}</p>

              <div className={styles.storyStat}>❌ {item.stat}</div>
            </div>
          ))}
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
            Refunds, bookings, reports and onboarding follow the same pattern.
            Here is what this one takes.
          </p>
        </div>

        <div className={styles.waysGrid}>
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
        </div>

        <p className={styles.waysFoot}>
          After launch, yours is a codebase to maintain. Ours is a dashboard:
          change a step, tailor it per customer or switch the agent off,
          without a deploy.
        </p>

        {/* TWO PIECES OF CODE */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>For your developers</span>
          <h2 className={styles.storyTitle}>
            Two Pieces of Code.
            <br />
            <span className={styles.storyHighlight}>The Rest Is Setup.</span>
          </h2>
          <p className={styles.storySubtitle}>
            One script tag in your app, one login endpoint on your server.
            Every agent after that is built in the dashboard.
          </p>
        </div>

        <div className={styles.codeGrid}>
          <figure className={styles.codeCard}>
            <figcaption>In your app</figcaption>
            <pre>
              <code>{FRONTEND_CODE}</code>
            </pre>
          </figure>
          <figure className={styles.codeCard}>
            <figcaption>On your server</figcaption>
            <pre>
              <code>{BACKEND_CODE}</code>
            </pre>
          </figure>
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
            workflow engine, an integrations layer and a chat front end, plus the
            glue and the upkeep. Sageion does each of those jobs in one platform,
            set up from a dashboard.
          </p>
        </div>

        <div className={styles.storyGrid}>
          {ALL_IN_ONE.map((item) => (
            <div
              key={item.title}
              className={`${styles.storyCard} ${styles.storyCardGood}`}
            >
              <div
                className={styles.storyIcon}
                style={{ background: "#e2e4ff" }}
              >
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.body}</p>

              <div className={styles.storyStat}>
                Instead of {item.otherwise}
              </div>
            </div>
          ))}
        </div>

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

        <div className={styles.storyGrid}>
          {HOW_IT_WORKS.map((item, i) => (
            <div key={item.step} className={styles.storyCard}>
              <div className={styles.storyIcon}>{i + 1}</div>

              <h3>{item.step}</h3>

              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <div className={styles.compareCta}>
          <Link href="/why-runtime" className={styles.compareCtaLink}>
            For engineers: what runs where, and why →
          </Link>
        </div>
      </section>

      {/* ============================================================
          5. SEE IT IN ACTION — VIDEO STRIP
          ============================================================ */}

      <section className={styles.videoStripSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>See It in Action</span>

          <h2 className={styles.storyTitle}>
            From Business APIs to{" "}
            <span className={styles.storyHighlight}>Working AI Agents</span>
          </h2>

          <p className={styles.storySubtitle}>
            Explore real product recordings showing how SageIon connects APIs,
            executes workflows, and creates interactive customer experiences.
          </p>
        </div>

        <div className={styles.videoStripWrap}>
          <div className={styles.videoStrip}>
            {VIDEO_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className={styles.videoTile}
                onClick={() => tile.available && openVideoModal(tile.id)}
                disabled={!tile.available}
              >
                <div
                  className={`${styles.videoTileThumb} ${
                    !tile.available ? styles.videoTileThumbDisabled : ""
                  }`}
                >
                  <span className={styles.videoTilePlay}>
                    {tile.available ? "▶" : "🔒"}
                  </span>

                  <span className={styles.videoTileDuration}>
                    {tile.duration}
                  </span>
                </div>

                <div className={styles.videoTileBody}>
                  <h3>{tile.label}</h3>

                  <p>{tile.blurb}</p>

                  <span className={styles.videoTileCta}>
                    {tile.available ? "Watch →" : "Coming soon"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.videoStripFooter}>
          <Link href="/platform" className={styles.videoStripMoreBtn}>
            Explore all capabilities →
          </Link>
        </div>
      </section>

      {/* ============================================================
          6. PROOF — LIVE DEMO
          ============================================================ */}

      <section className={styles.demoSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Experience the Runtime</span>

          <h2 className={styles.storyTitle}>
            Don't Just Watch AI Agents.
            <br />
            <span className={styles.storyHighlight}>
              See Them Execute Real Business Workflows.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Explore a reference Restaurant CRM. Trigger AI agents, inspect API
            calls, and follow business workflows from customer requests to
            actual backend operations — including human approvals.
          </p>
        </div>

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
              Experience AI agents running against a reference Restaurant CRM.
              Explore inventory operations, purchase orders, manager approvals,
              and other workflows to see how existing backend APIs can power
              customer-facing AI experiences with minimal changes to your
              existing systems.
            </p>

            <span className={styles.demoCardBtn}>
              Explore Demo Website <span>→</span>
            </span>
          </div>
        </a>
      </section>

      {/* ============================================================
          7. PRICING
          ============================================================ */}

      {/* ============================================================
          6b. DEPLOY ANYWHERE: CLOUD / ON-PREM / HYBRID
          ============================================================ */}

      <GuestLanguagesSection />

      <DeployAnywhereSection />

      <TrustBadgesSection />

      <HospitalityPathSection />

      <PricingPlansPage />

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
            Keep your backend. Connect your APIs. Your first agent can be live
            today, and every agent after it is a dashboard change, not a project.
          </p>
        </div>

        <div className={styles.finalCtaRow}>
          <button
            className={styles.finalCtaPrimary}
            onClick={() => (window.location.href = "/pricing")}
          >
            Start Free Trial →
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

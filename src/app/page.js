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
   PROBLEM → ONE SETUP INSTEAD OF FIVE PROJECTS → HOW IT WORKS → PROOF

   Positioning: AI agents inside restaurant & hospitality software,
   built from the APIs the software company already has. The buyer
   is the company that builds the software, not the restaurant.
   ============================================================ */

/* ============================================================
   1. THE PROBLEM
   ============================================================ */

const NIGHTMARE = [
  {
    icon: "⏰",
    title: "Months of custom AI development",
    body: "Building integrations, agent infrastructure, workflow execution, and customer-facing interfaces from scratch. By the time it launches, competitors may already have shipped.",
    stat: "Slow time to market",
  },
  {
    icon: "👥",
    title: "Chat alone isn't enough",
    body: "Restaurant workflows need more than text conversations. Managers need to review orders, select inventory, submit requests, and approve actions through interactive interfaces.",
    stat: "Poor user experience",
  },
  {
    icon: "🔧",
    title: "AI can't invent business data",
    body: "Letting an LLM generate prices, inventory levels, or order statuses creates operational risks. Business decisions need to rely on authoritative backend data.",
    stat: "Unreliable execution",
  },
  {
    icon: "🔄",
    title: "Business workflows don't fit in one request",
    body: "Inventory updates, purchase orders, reporting, and manager approvals can take minutes or require human intervention. Traditional request-response chat flows aren't enough.",
    stat: "Limited workflow execution",
  },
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
  },
  {
    icon: "🔗",
    title: "Your APIs as actions",
    body: "Import your POS, reservation, CRM and inventory APIs from cURL or an OpenAPI spec. Your authentication and business rules stay in your systems.",
    otherwise: "a tool-integration layer",
  },
  {
    icon: "⏳",
    title: "Multi-step operations",
    body: "Check stock, raise a purchase order, wait for the manager's approval or your back end, then carry on in the same chat. You set how long each step may wait.",
    otherwise: "a workflow engine",
  },
  {
    icon: "💬",
    title: "The assistant your users see",
    body: "A ready-made chat widget for your app. It knows who is signed in, shows forms, tables and buttons, replies in the guest's language and hands over to a person when needed.",
    otherwise: "a front end you build yourself",
  },
  {
    icon: "🏢",
    title: "Ready for all your customers",
    body: "Each brand, outlet group or franchise gets its own app, keys and usage. Run it in our cloud or on your own servers.",
    otherwise: "multi-tenant infrastructure you build",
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
          2. THE PROBLEM → THE SOLUTION
          ============================================================ */}

      <section className={styles.storySection}>
        {/* THE PROBLEM */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>🎯 The Challenge</span>

          <h2 className={styles.storyTitle}>
            Your Customers Want AI.
            <br />
            <span className={styles.storyHighlight}>
              Your Backend Wasn't Built for It.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Your restaurant CRM already manages orders, inventory, payments, and
            staff. Turning those capabilities into reliable AI-powered customer
            experiences requires more than connecting an LLM to your APIs.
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
            You don't need to rebuild your product.
          </span>
          <span className={styles.storyPivotLine} />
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
            Putting AI agents into a product usually means choosing an agent
            framework, a workflow engine, an integrations layer and a chat front
            end, then building the glue and keeping it all running. Sageion does
            each of those jobs in one platform, set up from a dashboard.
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
                  <h4>{tile.label}</h4>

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
            Keep your backend. Connect your APIs. Ship customer-facing AI agents
            without spending months rebuilding the infrastructure.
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

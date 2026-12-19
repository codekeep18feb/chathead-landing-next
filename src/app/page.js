"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import HeroSectionPage from "./herosection/page";
import PricingPlansPage from "./components/HeroSection/PricingPlansPage";
import RoadmapNextPage from "./components/HeroSection/RoadmapNextPage";
import VideoModal from "./components/shared/VideoModal";
import { VIDEO_CATALOG } from "./components/shared/videoCatalog";
import styles from "./page.module.css";
import {
  BuildFasterSection,
  DeployAnywhereSection,
  GuestLanguagesSection,
  HospitalityPathSection,
} from "./components/HomeNewFeatures";
import { TrustBadgesSection } from "./components/TrustBadges";

/* ============================================================
   THE STORY:
   THE PROBLEM → THE SOLUTION → THE DIFFERENCE → PROOF

   Positioning:
   The AI Runtime for Restaurant & Hospitality Software.

   SageIon connects existing business APIs, orchestrates
   intelligent workflows, and delivers dynamic customer-facing
   interfaces without requiring backend reconstruction.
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
   2. THE SOLUTION
   ============================================================ */

const AWAKENING = [
  {
    icon: "🔗",
    title: "Agents powered by your APIs",
    body: "Connect your existing business systems. Map customer intents to predefined API operations and workflows while keeping your authentication and business logic in your own infrastructure.",
  },
  {
    icon: "🖥️",
    title: "Dynamic customer-facing UI",
    body: "Go beyond text-based chat. Render interactive forms, tables, cards, buttons, and multiple screens using your existing API responses and configured UI definitions.",
  },
  {
    icon: "⏳",
    title: "Long-running workflows",
    body: "Pause workflows for approvals, preserve execution state, and resume through webhooks. The original request can end without ending the business process.",
  },
  {
    icon: "🔒",
    title: "Deterministic business execution",
    body: "Use AI to interpret intent. Let your APIs determine prices, inventory, order statuses, and business outcomes. Keep critical business operations under your control.",
  },
];

/* ============================================================
   3. RUNTIME VS BUILDING IT YOURSELF
   ============================================================ */

const RUNTIME_VS_FRAMEWORK = [
  {
    aspect: "Runtime infrastructure",
    framework: "You assemble and maintain it",
    sageion: "Provided by SageIon",
  },
  {
    aspect: "Async workflows",
    framework: "Build retry, pause and resume logic",
    sageion: "Built-in async execution primitives",
  },
  {
    aspect: "Multi-tenancy",
    framework: "Implement tenant isolation",
    sageion: "Tenant-aware execution model",
  },
  {
    aspect: "Billing & metering",
    framework: "Build execution attribution",
    sageion: "Per-app execution attribution",
  },
  {
    aspect: "Connector execution",
    framework: "Implement individual integrations",
    sageion: "Schema-driven operation registry",
  },
  {
    aspect: "Secrets management",
    framework: "Build and maintain the secrets layer",
    sageion: "Isolated stack and per-tenant secrets",
  },
  {
    aspect: "Deterministic execution",
    framework: "Implement routing and execution controls",
    sageion: "Predefined intent-to-operation routing",
  },
  {
    aspect: "Time to first workflow",
    framework: "Weeks of infrastructure work",
    sageion: "Designed to ship in days",
  },
  {
    aspect: "Operational overhead",
    framework: "Maintain the complete runtime",
    sageion: "Runtime infrastructure managed by SageIon",
  },
  {
    aspect: "Execution attribution",
    framework: "Build tracking and metering",
    sageion: "Per-execution app and user attribution",
  },
  {
    aspect: "Data custody",
    framework: "Depends on your architecture",
    sageion: "Designed around opaque identifiers",
  },
  {
    aspect: "Portability",
    framework: "Depends on your implementation",
    sageion: "Designed to avoid billing lock-in",
  },
];

/* ============================================================
   4. LLM VS DETERMINISTIC EXECUTION
   ============================================================ */

const LLM_TOLERANT_ROWS = [
  {
    concern: "Intent classification",
    deterministic: false,
    llm: true,
  },
  {
    concern: "API URL / method / authentication",
    deterministic: true,
    llm: false,
  },
  {
    concern: "Business response data",
    deterministic: true,
    llm: false,
  },
  {
    concern: "Template rendering",
    deterministic: true,
    llm: false,
  },
  {
    concern: "Data storage",
    deterministic: true,
    llm: false,
    note: "off by default",
  },
];

/* ============================================================
   5. PRODUCT DEMOS
   ============================================================ */

const VIDEO_TILES = [
  {
    id: "api-chaining",
    label: "Multi-Step API Workflows",
    blurb:
      "Connect business APIs and execute complex workflows through visual configuration.",
    available: true,
    duration: "2:27",
  },
  {
    id: "webhook-async",
    label: "Long-Running Workflows",
    blurb: "Pause for approvals, preserve state, and resume through webhooks.",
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
  const keyFeaturesRef = useRef(null);

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
  };

  const scrollToKeyFeatures = () => {
    if (keyFeaturesRef.current) {
      keyFeaturesRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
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

        {/* THE SOLUTION */}

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>The SageIon Approach</span>

          <h2 className={styles.storyTitle}>
            Turn Your Existing Systems Into
            <br />
            <span className={styles.storyHighlight}>
              Customer-Facing AI Agents
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Keep your backend, APIs, authentication, and business logic. SageIon
            provides the runtime that connects customer intent to real business
            operations and interactive customer experiences.
          </p>
        </div>

        <div className={styles.storyGrid}>
          {AWAKENING.map((item, i) => (
            <div
              key={i}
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
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          2b. NEW: BULK IMPORT, COPY AN APP, RUN & TEST, CONNECTORS
          ============================================================ */}

      <BuildFasterSection />

      <GuestLanguagesSection />

      {/* ============================================================
          3. WHY A RUNTIME INSTEAD OF BUILDING FROM FRAMEWORKS?
          ============================================================ */}

      <section className={styles.compareSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Why a Runtime?</span>

          <h2 className={styles.storyTitle}>
            Why Build Your Own{" "}
            <span className={styles.storyHighlight}>AI Runtime?</span>
          </h2>

          <p className={styles.storySubtitle}>
            Frameworks like LangChain and CrewAI provide building blocks for AI
            applications. But connecting those blocks to real business systems,
            managing execution, handling multi-tenancy, and delivering
            customer-facing interfaces is still your responsibility.
            <br />
            <br />
            SageIon brings these capabilities together in one runtime, so your
            team can focus on your product rather than rebuilding AI
            infrastructure.
          </p>
        </div>

        <div className={styles.compareTableWrap}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th>Capability</th>
                <th>Build It Yourself</th>
                <th>SageIon Runtime</th>
              </tr>
            </thead>

            <tbody>
              {RUNTIME_VS_FRAMEWORK.map((row, i) => (
                <tr key={i}>
                  <td className={styles.compareAspect}>{row.aspect}</td>

                  <td className={styles.compareFramework}>{row.framework}</td>

                  <td className={styles.compareSageion}>{row.sageion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.compareCta}>
          <Link href="/why-runtime" className={styles.compareCtaLink}>
            Read the full Runtime vs. Framework breakdown →
          </Link>
        </div>

        {/* MID-PAGE CTAS */}

        <div className={styles.midCtaRow}>
          <button
            className={styles.midCtaSecondary}
            onClick={() => openVideoModal("api-chaining")}
          >
            ▶ Watch the 2-minute demo
          </button>

          <a
            className={styles.midCtaPrimary}
            href="https://demo.sageion.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Break the Live Demo →
          </a>
        </div>
      </section>

      {/* ============================================================
          4. DETERMINISTIC EXECUTION ARCHITECTURE
          ============================================================ */}

      <section className={styles.proofSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Deterministic by Design</span>

          <h2 className={styles.storyTitle}>
            The Model Understands What the User Wants.
            <br />
            <span className={styles.storyHighlight}>
              The Runtime Controls What Happens Next.
            </span>
          </h2>

          <p className={styles.storySubtitle}>
            Use AI for language understanding. Use predefined operations,
            business APIs, and execution rules for real business actions.
          </p>
        </div>

        <div className={styles.proofGrid}>
          {/* LLM ARCHITECTURE */}

          <div className={styles.proofCard}>
            <h3>LLM-Tolerant Architecture</h3>

            <p>
              SageIon uses LLMs where language understanding is valuable, while
              keeping API execution, business data, and UI rendering
              deterministic.
            </p>

            <div className={styles.proofTableWrap}>
              <table className={styles.proofTable}>
                <thead>
                  <tr>
                    <th>Concern</th>
                    <th>Deterministic</th>
                    <th>LLM-Allowed</th>
                  </tr>
                </thead>

                <tbody>
                  {LLM_TOLERANT_ROWS.map((row, i) => (
                    <tr key={i}>
                      <td>{row.concern}</td>

                      <td>
                        {row.deterministic ? "✅" : "—"}
                        {row.note ? ` (${row.note})` : ""}
                      </td>

                      <td>{row.llm ? "✅" : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* EXECUTION FLOW */}

          <div className={styles.proofCard}>
            <h3>How It Works</h3>

            <p>
              Customer intent flows through predefined operations, API
              execution, and dynamic UI rendering. Each stage has a defined
              responsibility.
            </p>

            <ol className={styles.proofSteps}>
              <li>
                <strong>Intent</strong> — The LLM maps the user's message to a
                configured intent.
              </li>

              <li>
                <strong>Execution</strong> — SageIon executes the configured API
                operation or workflow, with conditional logic based on actual
                API responses.
              </li>

              <li>
                <strong>Rendering</strong> — Configured templates render API
                responses into forms, tables, cards, and interactive screens.
              </li>

              <li>
                <strong>Human Approval (optional)</strong> — When approval is
                required, the workflow pauses and resumes through a webhook. The
                configured execution rules remain in control.
              </li>
            </ol>
          </div>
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
          <button
            onClick={scrollToKeyFeatures}
            className={styles.videoStripMoreBtn}
          >
            Explore all capabilities →
          </button>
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

      <DeployAnywhereSection />

      <TrustBadgesSection />

      <HospitalityPathSection />

      <div ref={keyFeaturesRef} />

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

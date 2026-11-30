"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import HeroSectionPage from "./herosection/page";
import PricingPlansPage from "./components/HeroSection/PricingPlansPage";
import RoadmapNextPage from "./components/HeroSection/RoadmapNextPage";
import VideoModal from "./components/shared/VideoModal";
import { VIDEO_CATALOG } from "./components/shared/videoCatalog";
import styles from "./page.module.css";

/* ============================================================
   THE STORY: Nightmare → Awakening → Mechanism → Proof → Videos
   ============================================================ */

const NIGHTMARE = [
  {
    icon: "⏰",
    title: "8 months of backend dev",
    body: "Custom integrations, RAG pipelines, new UIs. By the time it launches, your clients' workflows have changed.",
    stat: "Average: 8 months",
  },
  {
    icon: "👥",
    title: "Forcing humans to chat",
    body: "Traditional chatbots force managers to type everything. Restaurant workflows need quick selections, not typing.",
    stat: "High user drop-off",
  },
  {
    icon: "🔧",
    title: "LLM hallucinations",
    body: "Letting an LLM generate prices or order statuses causes disasters. You need a single source of truth.",
    stat: "High risk, high cost",
  },
  {
    icon: "🔄",
    title: "30-second timeouts",
    body: "Inventory updates and report generation take minutes. Standard chatbots just fail.",
    stat: "Can't handle complex APIs",
  },
];

const AWAKENING = [
  {
    icon: "🔗",
    title: "API-first AI agents",
    body: "Connect your existing CRMs. The agent maps intents to your backend workflows, handling auth and data transformation.",
  },
  {
    icon: "🖼️",
    title: "Auto-UI generation",
    body: "Don't force users to chat. Generate custom UX screens (forms, tables, buttons) directly from your API responses.",
  },
  {
    icon: "⏳",
    title: "Durable async workflows",
    body: "Pause a workflow, walk away, resume tomorrow. State lives in DynamoDB with a TTL — the request ends, the workflow doesn't.",
  },
  {
    icon: "🔒",
    title: "Deterministic responses",
    body: "Tolerate LLM for intent matching, rely on your APIs for the truth. Never hallucinate a price or order status again.",
  },
];

const RUNTIME_VS_FRAMEWORK = [
  { aspect: "Runtime provided", framework: "You build it", sageion: "Built-in" },
  { aspect: "Async + webhooks", framework: "You write retry + resume logic", sageion: "Durable pause/resume primitive" },
  { aspect: "Multi-tenancy", framework: "You own tenant isolation", sageion: "Opt-in attachment model" },
  { aspect: "Billing & metering", framework: "You own attribution", sageion: "Invoice-shaped per app_name" },
  { aspect: "Connector execution", framework: "You write Slack/Google code", sageion: "Schema-driven operation registry" },
  { aspect: "Security surface", framework: "You own the secrets layer", sageion: "Isolated stack, per-tenant secrets" },
  { aspect: "Deterministic routing", framework: "Custom — usually LLM-allowed", sageion: "LLM classifies intent only" },
  { aspect: "Time to first workflow", framework: "Weeks", sageion: "Days" },
  { aspect: "Ops burden", framework: "Yours", sageion: "Sageion's" },
  { aspect: "Billing attribution", framework: "You build it", sageion: "Per-execution (app_name + uid)" },
  { aspect: "Data custody", framework: "Full context required", sageion: "Opaque uid only" },
  { aspect: "Billing lock-in", framework: "Bundled / contractual", sageion: "Designed for exit" },
];

const LLM_TOLERANT_ROWS = [
  { concern: "Intent classification", deterministic: false, llm: true },
  { concern: "API URL / method / auth", deterministic: true, llm: false },
  { concern: "Response content", deterministic: true, llm: false },
  { concern: "Template rendering", deterministic: true, llm: false },
  { concern: "Data storage", deterministic: true, llm: false, note: "off by default" },
];

/* The three video tiles in the scroll strip */
const VIDEO_TILES = [
  { id: "api-chaining", label: "API Chaining Demo", blurb: "Build multi-step booking flows visually in minutes", available: true, duration: "2:27" },
  { id: "webhook-async", label: "Async Webhook Demo", blurb: "Pause for approvals, store state, resume via webhook", available: true, duration: "9:29" },
  { id: "form-generation", label: "Generative Forms Demo", blurb: "Pre-filled, intelligent forms from your backend data", available: false, duration: "—" },
];

export default function Home() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const keyFeaturesRef = useRef(null);

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
    setVideoModalOpen(true);
  };
  const closeVideoModal = () => {
    setVideoModalOpen(false);
    setActiveVideo(null);
  };

  const scrollToKeyFeatures = () => {
    if (keyFeaturesRef.current) {
      keyFeaturesRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="body_contnet_section">
      {/* 1. HERO */}
      <HeroSectionPage />

      {/* 2. NIGHTMARE → AWAKENING */}
      <section className={styles.storySection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>The Reality</span>
          <h2 className={styles.storyTitle}>
            Why most vertical SaaS AI projects{" "}
            <span className={styles.storyHighlight}>fail</span>
          </h2>
          <p className={styles.storySubtitle}>
            You already have the data. Why is building an AI layer on top of it so hard?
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

        <div className={styles.storyPivot}>
          <span className={styles.storyPivotLine} />
          <span className={styles.storyPivotText}>There is a better way.</span>
          <span className={styles.storyPivotLine} />
        </div>

        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>The Awakening</span>
          <h2 className={styles.storyTitle}>
            This is how{" "}
            <span className={styles.storyHighlight}>AI agents should work</span>
          </h2>
          <p className={styles.storySubtitle}>
            You keep your backend. We give you the intelligent orchestration layer.
          </p>
        </div>

        <div className={styles.storyGrid}>
          {AWAKENING.map((item, i) => (
            <div key={i} className={`${styles.storyCard} ${styles.storyCardGood}`}>
              <div className={styles.storyIcon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FRAMEWORK VS RUNTIME */}
      <section className={styles.compareSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Why Runtime?</span>
          <h2 className={styles.storyTitle}>
            Why not just{" "}
            <span className={styles.storyHighlight}>use LangChain?</span>
          </h2>
          <p className={styles.storySubtitle}>
            It's the first question every CTO asks. Frameworks give you building
            blocks — you still build the runtime. We give you the runtime, ready
            to ship.
          </p>
        </div>

        <div className={styles.compareTableWrap}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Framework (Lyzr, LangChain, CrewAI)</th>
                <th>Sageion Runtime</th>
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

        {/* MID-PAGE CTA pair — for the visitor who just read the table */}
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

      {/* 4. LLM TOLERANT ARCHITECTURE */}
      <section className={styles.proofSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Deterministic by Design</span>
          <h2 className={styles.storyTitle}>
            The model decides what the user wants.{" "}
            <span className={styles.storyHighlight}>
              The runtime decides what happens next.
            </span>
          </h2>
        </div>

        <div className={styles.proofGrid}>
          <div className={styles.proofCard}>
            <h3>LLM Tolerant Architecture</h3>
            <p>
              We use LLMs where it's safe (intent matching) and deterministic
              APIs where it matters (data retrieval).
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
                      <td>{row.llm ? "✅" : "❌"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.proofCard}>
            <h3>How It Works</h3>
            <p>
              Three layers. One runtime. The model classifies intent; the chain
              executes the API call; the template renders the API response as a
              UI screen.
            </p>
            <ol className={styles.proofSteps}>
              <li>
                <strong>Intent</strong> — LLM maps the user's message to a
                predefined intent.
              </li>
              <li>
                <strong>Execution</strong> — The chain calls your API. It
                branches on the HTTP status code. Deterministically.
              </li>
              <li>
                <strong>Rendering</strong> — A Jinja2 template renders the API
                response as a form, table, or approval card.
              </li>
              <li>
                <strong>Pause (optional)</strong> — If a human must approve, the
                chain pauses. It resumes via webhook. The LLM cannot skip it.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 5. SEE IT IN ACTION — video strip */}
      <section className={styles.videoStripSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>See It In Action</span>
          <h2 className={styles.storyTitle}>
            Watch Sageion <span className={styles.storyHighlight}>transform a CRM</span>
          </h2>
          <p className={styles.storySubtitle}>
            Short, real recordings — not slide decks. More are added every month.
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
                <div className={`${styles.videoTileThumb} ${!tile.available ? styles.videoTileThumbDisabled : ""}`}>
                  <span className={styles.videoTilePlay}>{tile.available ? "▶" : "🔒"}</span>
                  <span className={styles.videoTileDuration}>{tile.duration}</span>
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
          <button onClick={scrollToKeyFeatures} className={styles.videoStripMoreBtn}>
            See all features →
          </button>
        </div>
      </section>

      {/* 6. PROOF: LIVE DEMO */}
      <section className={styles.demoSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Proof</span>
          <h2 className={styles.storyTitle}>
            Don't take our word for it.{" "}
            <span className={styles.storyHighlight}>Break it yourself.</span>
          </h2>
          <p className={styles.storySubtitle}>
            The Live Demo Directory runs against a reference Restaurant CRM.
            Click into the Inventory → Purchase Order → Manager Approval flow
            and watch every API call and human pause in real time.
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
              Loaded with real AI agents and workflows on a reference CRM. See
              exactly how your existing backend APIs can power this with the
              least effort — zero to minimal backend endpoint rewrites .
            </p>
            <span className={styles.demoCardBtn}>
              Check Demo Website <span>→</span>
            </span>
          </div>
        </a>
      </section>

      {/* 7. PRICING */}
      <div ref={keyFeaturesRef} />
      <PricingPlansPage />

      {/* 8. FINAL CTA — catch-all before roadmap */}
      <section className={styles.finalCtaSection}>
        <div className={styles.storyHeader}>
          <span className={styles.storyBadge}>Ready?</span>
          <h2 className={styles.storyTitle}>
            Stop building AI infrastructure.{" "}
            <span className={styles.storyHighlight}>Start shipping AI features.</span>
          </h2>
          <p className={styles.storySubtitle}>
            Start free. Ship in days. Rip it out in a weekend if you ever want to.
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

      {/* 9. ROADMAP */}
      {/* <RoadmapNextPage /> */}

      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />
    </div>
  );
}
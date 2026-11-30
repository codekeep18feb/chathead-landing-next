"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./WhyWeAreSpecial.module.css";

// Icons
import {
  FaRocket,
  FaShieldAlt,
  FaPlug,
  FaBrain,
  FaNetworkWired,
  FaPaintBrush,
  FaLock,
  FaRobot,
  FaArrowRight,
  FaCheckCircle,
  FaPlayCircle,
  FaCog,
  FaProjectDiagram,
  FaWaveSquare,
  FaChevronDown,
  FaChevronUp,
  FaLayerGroup,
  FaCodeBranch,
  FaMagic,
  FaServer,
  FaLink,
  FaKey,
  FaClock,
  FaRandom,
  FaExclamationTriangle,
  FaTasks,
  FaBolt,
  FaUsers,
} from "react-icons/fa";


/* ============================================================
   VIDEO SOURCE MAP
   ------------------------------------------------------------
   Add the real embed URL for each demo when available.

   Accepted formats for `videoUrl`:
     - YouTube:  "https://www.youtube.com/embed/VIDEO_ID"
     - Vimeo:    "https://player.vimeo.com/video/VIDEO_ID"
     - Loom:     "https://www.loom.com/embed/VIDEO_ID"

   While a URL is `null`, the modal renders a clean
   "Coming soon" state instead of a broken iframe.
   ============================================================ */
const VIDEOS = {
  "api-chaining": {
    title: "API Chaining Demo",
    description: "Complex API workflows built visually in minutes",
    duration: "3:15",
    // TODO: replace with real embed URL
    videoUrl: null,
  },
  "webhook-async": {
    title: "Async Webhook Demo",
    description: "True pause-and-resume — durable state, no timeouts",
    duration: "2:45",
    // TODO: replace with real embed URL
    videoUrl: null,
  },
  "form-generation": {
    title: "Generative Forms Demo",
    description: "AI-generated forms with pre-filled data",
    duration: "2:30",
    // TODO: replace with real embed URL
    videoUrl: null,
  },
  "admin-panel": {
    title: "Admin Panel Demo",
    description: "Complete control over your AI agents and workflows",
    duration: "4:00",
    // TODO: replace with real embed URL
    videoUrl: null,
  },
};

const WhyWeAreSpecial = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState({});
  const [expandedFeature, setExpandedFeature] = useState(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observerRef.current.observe(ref);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Lock body scroll while video modal is open
  useEffect(() => {
    if (videoModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [videoModalOpen]);

  const toggleFeature = (id) => {
    setExpandedFeature(expandedFeature === id ? null : id);
  };

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
    setVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    setActiveVideo(null);
  };

  const sections = [
    { id: "hero", label: "Overview" },
    { id: "problem", label: "The Problem" },
    { id: "solution", label: "The AI Layer" },
    { id: "key-features", label: "Key Features" },
    { id: "architecture", label: "Architecture" },
    { id: "workflows", label: "Restaurant Use Cases" },
    { id: "comparison", label: "Comparison" },
  ];

  // Currently active video object (or null)
  const currentVideo = activeVideo ? VIDEOS[activeVideo] : null;

  return (
    <div className={styles.pageWrapper}>
      {/* Fixed Navigation */}
      {/* <nav className={styles.stickyNav}>
        <div className={styles.navContainer}>
          <div className={styles.navLogo}>
            <span className={styles.logoIcon}>✨</span>
            <span className={styles.logoText}>Sageion</span>
          </div>
          <div className={styles.navLinks}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`${styles.navLink} ${activeSection === section.id ? styles.navLinkActive : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(section.id);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                    setActiveSection(section.id);
                  }
                }}
              >
                {section.label}
              </a>
            ))}
          </div>
          <button className={styles.navCta}>Start Free Trial</button>
        </div>
      </nav> */}

      {/* ============================================================
      HERO SECTION
      ============================================================ */}

      {/* ============================================================
      PROBLEM SECTION
      ============================================================ */}
      <section
        id="problem"
        className={styles.problemSection}
        ref={(el) => (sectionRefs.current.problem = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>😓 The Reality</span>
            <h2 className={styles.sectionTitle}>
              Why Most Restaurant AI Projects <span className={styles.gradientText}>Fail</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              You already have the data. Why is building an AI layer on top of it so hard?
            </p>
          </div>

          <div className={styles.problemGrid}>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>⏰</div>
              <h3>Months of Backend Dev</h3>
              <p>
                Building custom integrations, RAG pipelines, and new UIs takes months.
                By the time it launches, your menus or workflows have changed.
              </p>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>👥</div>
              <h3>Forcing Humans to Chat</h3>
              <p>
                Traditional chatbots force managers to type everything. Restaurant
                workflows are complex and require quick selections, not typing.
              </p>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>🔧</div>
              <h3>LLM Hallucinations</h3>
              <p>
                Letting an LLM generate prices or order statuses causes disasters.
                You need a single source of truth for business data.
              </p>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>🔄</div>
              <h3>30-Second Timeouts</h3>
              <p>
                If an inventory update or report generation takes 2 minutes, standard
                chatbots just fail. You need true async support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
      SOLUTION SECTION
      ============================================================ */}
      <section
        id="solution"
        className={styles.solutionSection}
        ref={(el) => (sectionRefs.current.solution = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>✨ The AI Layer</span>
            <h2 className={styles.sectionTitle}>
              This Is How <span className={styles.gradientText}>AI Agents Should Work</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              You keep your backend. We give you the intelligent orchestration layer.
            </p>
          </div>

          <div className={styles.solutionGrid}>
            <div className={styles.solutionCard}>
              <div
                className={styles.solutionIcon}
                style={{ background: "#4BCF9E20", color: "#4BCF9E" }}
              >
                <FaNetworkWired />
              </div>
              <h3>API-First AI Agents</h3>
              <p>
                Connect your existing CRMs. The AI agent maps intents to your backend
                workflows, handling auth and data transformation.
              </p>
            </div>

            <div className={styles.solutionCard}>
              <div
                className={styles.solutionIcon}
                style={{ background: "#667EEA20", color: "#667EEA" }}
              >
                <FaPaintBrush />
              </div>
              <h3>Auto-UI Generation</h3>
              <p>
                Don't force users to chat. The AI generates custom UX screens (forms,
                tables, buttons) directly from your API responses.
              </p>
            </div>

            <div className={styles.solutionCard}>
              <div
                className={styles.solutionIcon}
                style={{ background: "#F59E0B20", color: "#F59E0B" }}
              >
                <FaWaveSquare />
              </div>
              <h3>Durable Async Workflows</h3>
              <p>
                Pause a workflow, walk away, come back tomorrow. Mid-flight state is
                stored in DynamoDB with a TTL — the request ends, the workflow doesn't.
              </p>
            </div>

            <div className={styles.solutionCard}>
              <div
                className={styles.solutionIcon}
                style={{ background: "#EC489A20", color: "#EC489A" }}
              >
                <FaShieldAlt />
              </div>
              <h3>Zero Data Storage</h3>
              <p>
                No API request or response is stored by default. History is enabled
                per-API and only persists during a session. Explicit opt-in only.
              </p>
            </div>
          </div>

          {/* ============ VIDEO PROOF SECTION ============ */}
          <div className={styles.videoProofSection}>
            <div className={styles.videoProofHeader}>
              <span className={styles.videoProofBadge}>🎬 See It In Action</span>
              <h3>Watch Sageion Transform a Restaurant CRM</h3>
            </div>
            <div className={styles.videoProofGrid}>
              <div
                className={styles.videoProofCard}
                onClick={() => openVideoModal("api-chaining")}
              >
                <div className={`${styles.videoThumbnail} ${styles.videoThumbnailA}`}>
                  <div className={styles.videoThumbnailOverlay}>
                    <FaPlayCircle className={styles.videoPlayIcon} />
                    <span className={styles.videoThumbnailLabel}>
                      API Chaining Demo
                    </span>
                  </div>
                  <div className={styles.videoDuration}>
                    {VIDEOS["api-chaining"].duration}
                  </div>
                </div>
                <div className={styles.videoProofInfo}>
                  <h4>Complex API Chaining</h4>
                  <p>Build multi-step booking flows visually in minutes</p>
                </div>
              </div>

              <div
                className={styles.videoProofCard}
                onClick={() => openVideoModal("webhook-async")}
              >
                <div className={`${styles.videoThumbnail} ${styles.videoThumbnailB}`}>
                  <div className={styles.videoThumbnailOverlay}>
                    <FaPlayCircle className={styles.videoPlayIcon} />
                    <span className={styles.videoThumbnailLabel}>
                      Async Webhook Demo
                    </span>
                  </div>
                  <div className={styles.videoDuration}>
                    {VIDEOS["webhook-async"].duration}
                  </div>
                </div>
                <div className={styles.videoProofInfo}>
                  <h4>Durable Pause & Resume</h4>
                  <p>Pause for approvals, store state, resume via webhook</p>
                </div>
              </div>

              <div
                className={styles.videoProofCard}
                onClick={() => openVideoModal("form-generation")}
              >
                <div className={`${styles.videoThumbnail} ${styles.videoThumbnailC}`}>
                  <div className={styles.videoThumbnailOverlay}>
                    <FaPlayCircle className={styles.videoPlayIcon} />
                    <span className={styles.videoThumbnailLabel}>
                      Generative Forms Demo
                    </span>
                  </div>
                  <div className={styles.videoDuration}>
                    {VIDEOS["form-generation"].duration}
                  </div>
                </div>
                <div className={styles.videoProofInfo}>
                  <h4>Auto-UI Generation</h4>
                  <p>Pre-filled, intelligent forms from your backend data</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

 
 

      {/* ============================================================
      ARCHITECTURE SECTION
      ============================================================ */}
      <section
        id="architecture"
        className={styles.architectureSection}
        ref={(el) => (sectionRefs.current.architecture = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>🏗️ Architecture</span>
            <h2 className={styles.sectionTitle}>
              Deterministic by <span className={styles.gradientText}>Design.</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              The model decides what the user wants. The runtime decides what happens next.
            </p>
          </div>

          <div className={styles.architectureLayers}>
            <div className={styles.architectureLayer} style={{ width: "100%" }}>
              <div className={styles.layerContent}>
                <div className={styles.layerHeader}>
                  <div
                    className={styles.layerIcon}
                    style={{ background: "#4BCF9E20", color: "#4BCF9E" }}
                  >
                    <FaServer />
                  </div>
                  <h3>LLM Tolerant Architecture</h3>
                </div>
                <p>
                  We use LLMs where it's safe (intent matching) and deterministic APIs where
                  it matters (data retrieval).
                </p>

                <div style={{ overflowX: "auto", marginTop: "20px" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          Concern
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          Deterministic
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          LLM-Allowed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Intent classification
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          —
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          API URL / method / auth
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Response content
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Template rendering
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: "12px" }}>Data storage</td>
                        <td style={{ padding: "12px", color: "#10b981" }}>
                          ✅ (off by default)
                        </td>
                        <td style={{ padding: "12px" }}>❌</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
      WORKFLOWS SECTION
      ============================================================ */}
      <section
        id="workflows"
        className={styles.workflowsSection}
        ref={(el) => (sectionRefs.current.workflows = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>🔄 Use Cases</span>
            <h2 className={styles.sectionTitle}>
              Built for <span className={styles.gradientText}>Restaurant Operations</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              From table bookings to complex franchise workflows.
            </p>
          </div>

          <div className={styles.workflowsGrid}>
            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>🍽️</div>
              <h3>Table Reservations</h3>
              <p>
                Multi-step API chaining checking availability, holding the table, and
                confirming payment.
              </p>
              <div className={styles.workflowTags}>
                <span>Availability API</span>
                <span>Payment API</span>
                <span>Confirmation</span>
              </div>
            </div>

            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>📦</div>
              <h3>Order Status & Tracking</h3>
              <p>
                Users ask "Where is my order?". The AI hits your POS API and generates a
                custom UI timeline of the order status.
              </p>
              <div className={styles.workflowTags}>
                <span>POS API</span>
                <span>Auto-UI</span>
                <span>Async Check</span>
              </div>
            </div>

            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>💸</div>
              <h3>Refund Approvals</h3>
              <p>
                AI detects a refund intent, extracts the amount, and pauses the workflow
                for a Manager (Human-in-the-loop) to approve before hitting the payment
                gateway.
              </p>
              <div className={styles.workflowTags}>
                <span>RBAC</span>
                <span>Manual Pause</span>
                <span>Payment API</span>
              </div>
            </div>

            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>🏢</div>
              <h3>Franchise Management</h3>
              <p>
                Franchise owners ask for daily sales. The AI agent chains multiple store
                APIs, aggregates the data, and renders a dynamic table.
              </p>
              <div className={styles.workflowTags}>
                <span>Multi-Tenant</span>
                <span>Data Aggregation</span>
                <span>Table Generation</span>
              </div>
            </div>

            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>📊</div>
              <h3>Inventory Updates</h3>
              <p>
                Staff can update stock via natural language. The AI maps this to your
                backend inventory API without needing a new UI.
              </p>
              <div className={styles.workflowTags}>
                <span>Intent Detection</span>
                <span>Inventory API</span>
                <span>Custom Forms</span>
              </div>
            </div>

            <div className={styles.workflowCard}>
              <div className={styles.workflowIcon}>👨‍🍳</div>
              <h3>Staff Scheduling</h3>
              <p>
                Managers ask to swap shifts. The AI generates a form with available staff,
                and upon submission, triggers the HR API.
              </p>
              <div className={styles.workflowTags}>
                <span>HR API</span>
                <span>Generative Forms</span>
                <span>Conflict Check</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
      COMPARISON SECTION
      ============================================================ */}
      <section
        id="comparison"
        className={styles.comparisonSection}
        ref={(el) => (sectionRefs.current.comparison = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>⚔️ Comparison</span>
            <h2 className={styles.sectionTitle}>
              Sageion vs. <span className={styles.gradientText}>The Rest</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              See for yourself why Sageion is the clear choice for API-first AI Agents.
            </p>
          </div>

          <div className={styles.comparisonTable}>
            <div className={styles.comparisonRow}>
              <div className={styles.comparisonCellHeader}>Aspect</div>
              <div className={styles.comparisonCellHeader}>Traditional Chatbots</div>
              <div className={styles.comparisonCellHeader}>Sageion AI Agents</div>
            </div>
            <div className={styles.comparisonRow}>
              <span>Primary Interface</span>
              <span className={styles.negative}>Text-based chat</span>
              <span className={styles.positive}>Auto-generated UX screens</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Data Source</span>
              <span className={styles.negative}>LLM hallucinations</span>
              <span className={styles.positive}>Your existing backend APIs</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Workflow Complexity</span>
              <span className={styles.negative}>Single-step Q&A</span>
              <span className={styles.positive}>Multi-step API chaining</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Human-in-the-Loop</span>
              <span className={styles.negative}>None</span>
              <span className={styles.positive}>Manual pauses & approvals</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Long-Running Tasks</span>
              <span className={styles.negative}>30s timeout</span>
              <span className={styles.positive}>True Async Webhooks</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Data Storage</span>
              <span className={styles.negative}>Stores everything</span>
              <span className={styles.positive}>Zero by default</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Billing attribution</span>
              <span className={styles.negative}>Build your own pipeline</span>
              <span className={styles.positive}>Per-execution (app_name + uid)</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Data custody</span>
              <span className={styles.negative}>Full context required</span>
              <span className={styles.positive}>Opaque uid only</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Billing lock-in</span>
              <span className={styles.negative}>Bundled / contractual</span>
              <span className={styles.positive}>Designed for exit</span>
            </div>

            <div className={styles.comparisonRow}>
              <span>Attachment Model</span>
              <span className={styles.negative}>All-or-nothing</span>
              <span className={styles.positive}>Opt-in per app</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Role Management</span>
              <span className={styles.negative}>Basic access control</span>
              <span className={styles.positive}>Granular RBAC for franchises</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Core System Changes</span>
              <span className={styles.negative}>Major rewrites</span>
              <span className={styles.positive}>Zero changes</span>
            </div>
            <div className={styles.comparisonRow}>
              <span>Implementation Time</span>
              <span className={styles.negative}>6-12 months</span>
              <span className={styles.positive}>Days to weeks</span>
            </div>
          </div>
        </div>
      </section>


      {/* ============================================================
      FINAL CTA SECTION
      ============================================================ */}
      <section className={styles.finalCTASection}>
        <div className={styles.sectionContainer}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaBadge}>🚀 Ready to Build Your AI Layer?</span>
              <h2 className={styles.ctaTitle}>
                Turn Your CRM into an <span className={styles.gradientText}>AI Agent</span>{" "}
                Today
              </h2>
              <p className={styles.ctaSubtitle}>
                Join the restaurant tech teams building intelligent, multi-step workflows on
                top of existing APIs. Start with our free forever tier.
              </p>
              <div className={styles.ctaButtons}>
                <button className={styles.ctaPrimaryBtn}>
                  Start Free Trial <FaArrowRight className={styles.ctaArrow} />
                </button>
                <button className={styles.ctaSecondaryBtn}>Schedule Demo →</button>
              </div>
              <div className={styles.ctaTrust}>
                <span>🔒 No credit card required</span>
                <span>⚡ 3-minute setup</span>
                <span>🌟 Free forever tier</span>
                <span>🏆 You own your users & auth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
      VIDEO MODAL
      ------------------------------------------------------------
      If the active video has a real `videoUrl`, embed it as an
      iframe. Otherwise, render a clean "coming soon" state so we
      never ship "Replace with actual video embed" text again.
      ============================================================ */}
      {videoModalOpen && currentVideo && (
        <div className={styles.videoModal} onClick={closeVideoModal}>
          <div
            className={styles.videoModalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.videoModalClose}
              onClick={closeVideoModal}
              aria-label="Close video"
            >
              ✕
            </button>

            <div className={styles.videoModalBody}>
              {currentVideo.videoUrl ? (
                <div className={styles.videoEmbedWrapper}>
                  <iframe
                    className={styles.videoEmbed}
                    src={currentVideo.videoUrl}
                    title={currentVideo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className={styles.videoComingSoon}>
                  <FaPlayCircle className={styles.videoComingSoonIcon} />
                  <h3 className={styles.videoComingSoonTitle}>
                    {currentVideo.title}
                  </h3>
                  <p className={styles.videoComingSoonText}>
                    This demo is being recorded. Book a live walkthrough and we'll show
                    you the full workflow in real time.
                  </p>
                  <a href="/contact_us" className={styles.videoComingSoonBtn}>
                    Book a Live Demo →
                  </a>
                </div>
              )}

              <div className={styles.videoModalInfo}>
                <h3>{currentVideo.title}</h3>
                <p>{currentVideo.description}</p>
                <span className={styles.videoModalDuration}>
                  ⏱ {currentVideo.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhyWeAreSpecial;

"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./AdminFeatures.module.css";

import {
  FaPlug,
  FaNetworkWired,
  FaPaintBrush,
  FaCheckCircle,
} from "react-icons/fa";

import KeyFeaturesSection from "./KeyFeaturesSection";
import KeyFeaturesCardview from "./KeyFeaturesCardview";

import { VIDEO_CATALOG } from "../../shared/videoCatalog";
import VideoModal from "../../shared/VideoModal";

/* ============================================================
   ADMIN FEATURES

   Reusable product capability block:
   - Core Capabilities (Accordion / Card View)
   - Architecture (3 Layers)

   Positioning:
   Sageion is the CRM-Controlled Agent Runtime for vertical
   SaaS and CRM providers.

   It connects existing business APIs, orchestrates
   AI-powered workflows, and delivers dynamic
   customer-facing interfaces without requiring
   backend reconstruction.
   ============================================================ */

const AdminFeatures = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [featurePages, setFeaturePages] = useState({});
  const [imagePages, setImagePages] = useState({});
  const [viewMode, setViewMode] = useState("accordion");

  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  /* ============================================================
     VIEW MODE PERSISTENCE
     First two visits show card view.
     Subsequent visits show accordion view.
     ============================================================ */

  useEffect(() => {
    const visitCount = localStorage.getItem("sageionVisitCount");
    const count = visitCount ? parseInt(visitCount, 10) : 0;

    if (count < 2) {
      setViewMode("card");
    } else {
      setViewMode("accordion");
    }

    localStorage.setItem(
      "sageionVisitCount",
      (count + 1).toString()
    );
  }, []);

  /* ============================================================
     INTERSECTION OBSERVER
     Kept for future scroll animations.
     ============================================================ */

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      () => {},
      {
        threshold: 0.15,
      }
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

  /* ============================================================
     VIDEO MODAL
     ============================================================ */

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
  };

  return (
    <div className={styles.pageWrapper}>

      {/* ============================================================
          CORE CAPABILITIES
          ============================================================ */}

      <section
        id="key-features"
        className={styles.featuresSection}
        ref={(el) => (sectionRefs.current["key-features"] = el)}
      >
        <div className={styles.sectionContainer}>

          <div className={styles.sectionHeader}>

            <span className={styles.sectionBadge}>
              ⚡ Core Capabilities
            </span>

            <h2 className={styles.sectionTitle}>
              Everything Your AI Agents{" "}
              <span className={styles.gradientText}>
                Need to Work
              </span>
            </h2>

            <p className={styles.sectionSubtitle}>
              From connecting your existing business APIs to
              executing complex workflows and rendering dynamic
              customer-facing interfaces, SageIon provides the
              runtime infrastructure to bring AI agents into
              your existing product.
            </p>

            <div className={styles.viewTabs}>

              <button
                className={`${styles.viewTab} ${
                  viewMode === "accordion"
                    ? styles.viewTabActive
                    : ""
                }`}
                onClick={() => setViewMode("accordion")}
              >
                Accordion View
              </button>

              <button
                className={`${styles.viewTab} ${
                  viewMode === "card"
                    ? styles.viewTabActive
                    : ""
                }`}
                onClick={() => setViewMode("card")}
              >
                Card View
              </button>

            </div>
          </div>

          {viewMode === "accordion" ? (
            <KeyFeaturesSection
              featurePages={featurePages}
              setFeaturePages={setFeaturePages}
              imagePages={imagePages}
              setImagePages={setImagePages}
              openVideoModal={openVideoModal}
            />
          ) : (
            <KeyFeaturesCardview
              featurePages={featurePages}
              setFeaturePages={setFeaturePages}
              imagePages={imagePages}
              setImagePages={setImagePages}
              openVideoModal={openVideoModal}
            />
          )}

          <p className={styles.pictureNote}>
            Admin and code screens are redrawn to be easier to read. The chat pictures and videos are real.
          </p>

        </div>
      </section>


      {/* ============================================================
          SAGEION ARCHITECTURE

          Three interconnected layers:

          1. Customer Interface Layer
          2. Agent Execution Layer
          3. Business Systems Layer
          ============================================================ */}

      <section
        id="architecture"
        className={styles.architectureSection}
        ref={(el) => (sectionRefs.current.architecture = el)}
      >
        <div className={styles.sectionContainer}>

          <div className={styles.sectionHeader}>

            <span className={styles.sectionBadge}>
              🏗️ Architecture
            </span>

            <h2 className={styles.sectionTitle}>
              From Business APIs{" "}
              <span className={styles.gradientText}>
                to Customer-Facing AI
              </span>
            </h2>

            <p className={styles.sectionSubtitle}>
              SageIon connects your existing backend APIs,
              orchestrates business workflows, and renders
              dynamic customer-facing interfaces — all through
              one runtime.
            </p>

          </div>


          {/* ============================================================
              LAYER 1 — CUSTOMER INTERFACE
              ============================================================ */}

          <div className={styles.architectureLayers}>

            <div className={styles.architectureLayer}>

              <div className={styles.layerNumber}>
                1
              </div>

              <div className={styles.layerContent}>

                <div className={styles.layerHeader}>

                  <div
                    className={styles.layerIcon}
                    style={{
                      background: "#4BCF9E20",
                      color: "#4BCF9E",
                    }}
                  >
                    <FaPaintBrush />
                  </div>

                  <h3>Customer Interface Layer</h3>

                </div>

                <p>
                  Dynamic, interactive customer-facing experiences
                  generated from your business data and API responses.
                  No need to hardcode every screen or interaction.
                </p>

                <ul className={styles.layerDetails}>

                  <li>
                    <FaCheckCircle />
                    Templated responses with Nunjucks
                  </li>

                  <li>
                    <FaCheckCircle />
                    Style transformations (bold, highlight, buttons)
                  </li>

                  <li>
                    <FaCheckCircle />
                    Structural transformations (tables, cards, lists)
                  </li>

                  <li>
                    <FaCheckCircle />
                    Media transformations (images, PDFs)
                  </li>

                  <li>
                    <FaCheckCircle />
                    Multiple screens from a single API response
                  </li>

                </ul>

              </div>
            </div>


            {/* ============================================================
                LAYER 2 — AGENT EXECUTION
                ============================================================ */}

            <div className={styles.architectureLayer}>

              <div className={styles.layerNumber}>
                2
              </div>

              <div className={styles.layerContent}>

                <div className={styles.layerHeader}>

                  <div
                    className={styles.layerIcon}
                    style={{
                      background: "#667EEA20",
                      color: "#667EEA",
                    }}
                  >
                    <FaNetworkWired />
                  </div>

                  <h3>Agent Execution Layer</h3>

                </div>

                <p>
                  Translate customer intent into real business
                  operations through API execution, multi-step
                  workflows, conditional logic, and dynamic responses.
                </p>

                <ul className={styles.layerDetails}>

                  <li>
                    <FaCheckCircle />
                    Generative AI form creation with pre-filled values
                  </li>

                  <li>
                    <FaCheckCircle />
                    Complex API chaining with conditional logic
                  </li>

                  <li>
                    <FaCheckCircle />
                    Asynchronous webhook execution without 30-second
                    request timeouts
                  </li>

                  <li>
                    <FaCheckCircle />
                    Session memory across actions
                  </li>

                  <li>
                    <FaCheckCircle />
                    RAG integration for knowledge retrieval
                  </li>

                </ul>

              </div>
            </div>


            {/* ============================================================
                LAYER 3 — BUSINESS SYSTEMS
                ============================================================ */}

            <div className={styles.architectureLayer}>

              <div className={styles.layerNumber}>
                3
              </div>

              <div className={styles.layerContent}>

                <div className={styles.layerHeader}>

                  <div
                    className={styles.layerIcon}
                    style={{
                      background: "#F59E0B20",
                      color: "#F59E0B",
                    }}
                  >
                    <FaPlug />
                  </div>

                  <h3>Business Systems Layer</h3>

                </div>

                <p>
                  Connect SageIon to your existing business
                  infrastructure. Keep your APIs, authentication,
                  data ownership, and business logic within
                  your own systems.
                </p>

                <ul className={styles.layerDetails}>

                  <li>
                    <FaCheckCircle />
                    Primary and secondary authentication
                    (Bearer, API Key, Basic)
                  </li>

                  <li>
                    <FaCheckCircle />
                    Protected and public API support
                  </li>

                  <li>
                    <FaCheckCircle />
                    Webhook callbacks for long-running workflows
                  </li>

                  <li>
                    <FaCheckCircle />
                    No direct database access required
                  </li>

                  <li>
                    <FaCheckCircle />
                    Multi-tenant architecture
                  </li>

                </ul>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ============================================================
          VIDEO MODAL
          ============================================================ */}

      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />

    </div>
  );
};

export default AdminFeatures;

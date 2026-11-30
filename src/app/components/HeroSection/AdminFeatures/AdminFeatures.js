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

import VideoModal from "./VideoModal";
import { VIDEO_CATALOG } from "./videoCatalog";

/* ============================================================
   ADMIN FEATURES
   This file is now a REUSABLE BLOCK:
   - Key Features (accordion / card view)
   - Architecture (3 layers)
   Everything else (Time Savings, Integrations, Security,
   Scalability, Growth Path, WhyWeAreSpecial, HowDiffrentMagicChat)
   lives in page.js or has been deleted.
   ============================================================ */

const AdminFeatures = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [featurePages, setFeaturePages] = useState({});
  const [imagePages, setImagePages] = useState({});
  const [viewMode, setViewMode] = useState("accordion");

  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  /* View mode persistence: first visit shows card view */
  useEffect(() => {
    const visitCount = localStorage.getItem("sageionVisitCount");
    const count = visitCount ? parseInt(visitCount, 10) : 0;

    if (count < 2) {
      setViewMode("card");
    } else {
      setViewMode("accordion");
    }

    localStorage.setItem("sageionVisitCount", (count + 1).toString());
  }, []);

  /* Intersection observer (kept for future scroll animations) */
  useEffect(() => {
    observerRef.current = new IntersectionObserver(() => {}, {
      threshold: 0.15,
    });

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observerRef.current.observe(ref);
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
    setVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    setActiveVideo(null);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ============================================================
          KEY FEATURES
          ============================================================ */}
      <section
        id="key-features"
        className={styles.featuresSection}
        ref={(el) => (sectionRefs.current["key-features"] = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>⚡ Core Capabilities</span>
            <h2 className={styles.sectionTitle}>
              Built for{" "}
              <span className={styles.gradientText}>AI Orchestration</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Every card below is implemented in the runtime — not aspirational.
              Expand any card to see exactly how it's engineered.
            </p>

            <div className={styles.viewTabs}>
              <button
                className={`${styles.viewTab} ${
                  viewMode === "accordion" ? styles.viewTabActive : ""
                }`}
                onClick={() => setViewMode("accordion")}
              >
                Accordion View
              </button>
              <button
                className={`${styles.viewTab} ${
                  viewMode === "card" ? styles.viewTabActive : ""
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
        </div>
      </section>

      {/* ============================================================
          ARCHITECTURE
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
              Built Different.{" "}
              <span className={styles.gradientText}>Works Better.</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              The three-layer architecture that makes Sageion infinitely more
              powerful.
            </p>
          </div>

          <div className={styles.architectureLayers}>
            <div className={styles.architectureLayer}>
              <div className={styles.layerNumber}>1</div>
              <div className={styles.layerContent}>
                <div className={styles.layerHeader}>
                  <div
                    className={styles.layerIcon}
                    style={{ background: "#4BCF9E20", color: "#4BCF9E" }}
                  >
                    <FaPaintBrush />
                  </div>
                  <h3>Presentation Layer</h3>
                </div>
                <p>
                  Dynamic UI generation from API responses. No hardcoded screens.
                </p>
                <ul className={styles.layerDetails}>
                  <li>
                    <FaCheckCircle /> Templated responses with Nunjucks
                  </li>
                  <li>
                    <FaCheckCircle /> Style transformations (bold, highlight,
                    buttons)
                  </li>
                  <li>
                    <FaCheckCircle /> Structural transformations (tables, cards,
                    lists)
                  </li>
                  <li>
                    <FaCheckCircle /> Media transformations (images, PDFs)
                  </li>
                  <li>
                    <FaCheckCircle /> Multiple screens from single API response
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.architectureLayer}>
              <div className={styles.layerNumber}>2</div>
              <div className={styles.layerContent}>
                <div className={styles.layerHeader}>
                  <div
                    className={styles.layerIcon}
                    style={{ background: "#667EEA20", color: "#667EEA" }}
                  >
                    <FaNetworkWired />
                  </div>
                  <h3>Orchestration Layer</h3>
                </div>
                <p>Intent → API/Chain → Response screens with dynamic forms.</p>
                <ul className={styles.layerDetails}>
                  <li>
                    <FaCheckCircle /> Generative AI form creation with
                    pre-filled values
                  </li>
                  <li>
                    <FaCheckCircle /> Complex API chaining with conditional
                    logic
                  </li>
                  <li>
                    <FaCheckCircle /> True async webhook support (no 30s
                    timeout)
                  </li>
                  <li>
                    <FaCheckCircle /> Session memory across all actions
                  </li>
                  <li>
                    <FaCheckCircle /> RAG integration for knowledge retrieval
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.architectureLayer}>
              <div className={styles.layerNumber}>3</div>
              <div className={styles.layerContent}>
                <div className={styles.layerHeader}>
                  <div
                    className={styles.layerIcon}
                    style={{ background: "#F59E0B20", color: "#F59E0B" }}
                  >
                    <FaPlug />
                  </div>
                  <h3>Integration Layer</h3>
                </div>
                <p>Connect to anything without changing your systems.</p>
                <ul className={styles.layerDetails}>
                  <li>
                    <FaCheckCircle /> Primary + Secondary authentication
                    (Bearer, API Key, Basic)
                  </li>
                  <li>
                    <FaCheckCircle /> Protected and public API support
                  </li>
                  <li>
                    <FaCheckCircle /> Webhook callbacks for long-running
                    processes
                  </li>
                  <li>
                    <FaCheckCircle /> No database access required
                  </li>
                  <li>
                    <FaCheckCircle /> Multi-tenant ready from day one
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />
    </div>
  );
};

export default AdminFeatures;
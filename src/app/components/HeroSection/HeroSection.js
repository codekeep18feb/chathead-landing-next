
"use client";

import React, { useEffect, useState } from "react";
import styles from "./HeroSection.module.css";
import ChatComponent from "../ChatComponent";
import VideoModal from "../shared/VideoModal";
import { VIDEO_CATALOG } from "../shared/videoCatalog";

const HeroSection = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  // Animated tagline
  const firstText = "Your systems. Your AI. Your Rules.";
  const secondText = "Your Runtime.";

  useEffect(() => {
    const fullText = `${firstText}|${secondText}`;
    let index = 0;

    const typingInterval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;

      if (index >= fullText.length) {
        index = 0;
        setTypedText("");
      }
    }, 180);

    return () => clearInterval(typingInterval);
  }, []);

  // Hero background videos
  const videos = ["/video/video1.mp4", "/video/video4.mp4"];

  const openVideoModal = (videoId) => {
    setActiveVideo(videoId);
    setVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    setActiveVideo(null);
  };

  return (
    <section className={styles["solve-section"]}>
      <div className={styles["video-container"]}>
        <video
          key={currentVideo}
          className={styles["hero-video"]}
          autoPlay
          muted
          playsInline
          onEnded={() =>
            setCurrentVideo((prev) => (prev + 1) % videos.length)
          }
        >
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>

        <div className={styles.overlay}></div>

        <div className={styles.hero_content}>
          <div className={styles.container}>

            {/* ANNOUNCEMENT */}
            <a href="/deployment/" className={styles.announce}>
              <span className={styles.announceTag}>NEW</span>
              Sageion On-Prem is here — keep guest and payment data on your own servers
              <span aria-hidden="true">→</span>
            </a>

            {/* HEADLINE */}
            <div>
              <h1 className={styles.title}>
                The AI Runtime for
                <br />
                <span className={styles.highlight}>
                  Restaurant &amp; Hospitality Software.
                </span>
              </h1>

              {/* COMPETITIVE HOOK + SUPPORTING DESCRIPTION */}
              <p className={styles.subtitle}>
                <span
                  style={{
                    display: "block",
                    fontWeight: 700,
                  }}
                >
                  Your competitors are spending 8 months building AI agents
                  that still aren't shipping.
                  <br />
                  You can have your first agent running this afternoon — and in production in 2 weeks.
                </span>

                <span
                  style={{
                    display: "block",
                    marginTop: "10px",
                    fontSize: "0.9em",
                    // opacity: 0.8,
                    fontWeight: 400,
                    color:"#fff"
                  }}
                >
                  Turn your existing POS, reservation and CRM APIs into AI
                  agents for guests, staff and managers — with intelligent
                  workflows, dynamic UI, and long-running execution — without
                  rebuilding your backend.
                </span>
              </p>
            </div>

            {/* MIDDLE SECTION */}
            <div className={styles.middlesection}>
              <div className={styles.middleContent}>
                <p className={styles.tagline}>
                  {(() => {
                    const [first = "", second = ""] =
                      typedText.split("|");

                    const systems = "Your systems.";
                    const ai = " Your AI.";
                    const rules = " Your Rules.";

                    return (
                      <>
                        <span className={styles.taglineHighlight}>
                          {first.slice(0, systems.length)}
                        </span>

                        {first.length > systems.length && (
                          <span>
                            {first.slice(
                              systems.length,
                              systems.length + ai.length
                            )}
                          </span>
                        )}

                        {first.length >
                          systems.length + ai.length && (
                          <span className={styles.taglineHighlight}>
                            {first.slice(
                              systems.length + ai.length
                            )}
                          </span>
                        )}

                        {!typedText.includes("|") && (
                          <span className={styles.typingCursor}>
                            |
                          </span>
                        )}

                        {typedText.includes("|") && (
                          <>
                            <br />
                            <span className={styles.backendTagline}>
                              {second}
                            </span>

                            {second.length < secondText.length && (
                              <span className={styles.typingCursor}>
                                |
                              </span>
                            )}
                          </>
                        )}
                      </>
                    );
                  })()}
                </p>

                {/* THREE CTAs */}
                <div className={styles.bannerActions}>
                  <button
                    className={`${styles.learnMoreBtn} ${styles.primaryButton}`}
                    onClick={() =>
                      (window.location.href = "/pricing")
                    }
                  >
                    Start Free Trial →
                  </button>

                  <button
                    className={`${styles.learnMoreBtn} ${styles.secondaryButton}`}
                    onClick={() => openVideoModal("api-chaining")}
                  >
                    ▶ Watch Demo
                  </button>

                  <button
                    className={`${styles.learnMoreBtn} ${styles.tryMe}`}
                    onClick={() =>
                      window.open(
                        "https://demo.sageion.com/",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    Break the Demo →
                  </button>
                </div>
              </div>

              <div className={styles.chatPart}>
                <ChatComponent />
              </div>
            </div>
          </div>

          {/* UPDATED VALUE PROPOSITIONS */}
          <div className={styles.valueProps}>
            <div className={styles.valuePropsTrack}>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔒</span>
                Your Data Stays Yours
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>⚡</span>
                Deterministic Execution
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🖥️</span>
                Dynamic Customer UI
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔗</span>
                Works With Your Existing APIs
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🧩</span>
                Multi-Tenant Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* VIDEO MODAL */}
      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />
    </section>
  );
};

export default HeroSection;

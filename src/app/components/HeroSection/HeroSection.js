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

  // ─── Typed tagline ─────────────────────────────────────────────
  const firstText = "Your systems. Your AI. Your Rules.";
  const secondText = "The runtime your vertical SaaS was missing.";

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
          onEnded={() => setCurrentVideo((prev) => (prev + 1) % videos.length)}
        >
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>

        <div className={styles.overlay}></div>

        <div className={styles.hero_content}>
          <div className={styles.container}>
            {/* HEADLINE */}
            <div>
              <h1 className={styles.title}>
                The Deterministic AI Runtime for
                <br />
                <span className={styles.highlight}>Vertical SaaS CRMs.</span>
              </h1>

              <p className={styles.subtitle}>
                Your competitors are 8 months into an AI agent that won't ship.
                You can ship in 2 weeks.
                <br />
                <span style={{ fontSize: "0.9em", opacity: 0.8 }}>
                  Keep your backend. Add 2 lines of code. Ship AI agents that
                  never hallucinate a refund. Built for 70,000-restaurant scale.
                </span>
              </p>
            </div>

            <div className={`${styles.middlesection}`}>
              <div className={styles.middleContent}>
                <p className={styles.tagline}>
                  {(() => {
                    const [first = "", second = ""] = typedText.split("|");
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
                              systems.length + ai.length,
                            )}
                          </span>
                        )}
                        {first.length > systems.length + ai.length && (
                          <span className={styles.taglineHighlight}>
                            {first.slice(systems.length + ai.length)}
                          </span>
                        )}
                        {!typedText.includes("|") && (
                          <span className={styles.typingCursor}>|</span>
                        )}
                        {typedText.includes("|") && (
                          <>
                            <br />
                            <span className={styles.backendTagline}>
                              {second}
                            </span>
                            {second.length < secondText.length && (
                              <span className={styles.typingCursor}>|</span>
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
                    onClick={() => (window.location.href = "/pricing")}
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
                        "noopener,noreferrer",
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

          {/* VALUE PROPS */}
          <div className={styles.valueProps}>
            <div className={styles.valuePropsTrack}>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>⚡</span> Runtime, not
                framework
              </span>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔒</span> Zero data stored by
                default
              </span>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>💰</span> No LLM token costs
              </span>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔗</span> Your APIs do the
                work, not the model
              </span>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🧩</span> Built for 70,000
                restaurants
              </span>
              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔐</span> You own your users
                &amp; auth
              </span>
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        video={activeVideo ? VIDEO_CATALOG[activeVideo] : null}
        onClose={closeVideoModal}
      />
    </section>
  );
};

export default HeroSection;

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
          // Shown at once while the video loads, so the hero is not blank on slow connections.
          poster="/video/video1-poster.webp"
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
              <p className={styles.eyebrow}>
                For companies building restaurant &amp; hospitality software
              </p>
              <h1 className={styles.title}>
                AI agents inside your product,
                <br />
                <span className={styles.highlight}>
                  built from the APIs you already have.
                </span>
              </h1>

              <p className={styles.subtitle}>
                <span
                  style={{
                    display: "block",
                    fontWeight: 700,
                  }}
                >
                  Your users ask. Your backend decides. Sageion runs it.
                </span>
                <span
                  style={{
                    display: "block",
                    marginTop: "10px",
                    fontSize: "0.9em",
                    fontWeight: 400,
                    color: "#fff",
                  }}
                >
                  Give guests, staff and managers an assistant in your app that
                  checks stock, raises purchase orders, waits for approval and
                  shows real forms and tables, without rebuilding your backend
                  or building an AI stack of your own.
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
                Answers From Your Own Data
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🖥️</span>
                Real Forms &amp; Tables, Not Just Chat
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🔗</span>
                Works With Your Existing APIs
              </span>

              <span className={styles.valueProp}>
                <span className={styles.valueIcon}>🧩</span>
                Cloud or On-Prem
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


"use client";

import React, { useEffect, useState } from "react";
import { preload } from "react-dom";
import styles from "./HeroSection.module.css";
import ChatComponent from "../ChatComponent";
import VideoModal from "../shared/VideoModal";
import { VIDEO_CATALOG } from "../shared/videoCatalog";

const HeroSection = () => {
  // The largest thing on the first screen: fetch it with the page, not after the styles
  preload("/video/video1-poster.webp", { as: "image", fetchPriority: "high" });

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
              <p className={styles.category}>
                <a
                  href="/crm-controlled-agent-runtime/"
                  className={styles.categoryName}
                  title="What is a CRM-Controlled Agent Runtime?"
                >
                  The CRM-Controlled Agent Runtime
                </a>
                <span className={styles.categoryFor}>
                  for vertical SaaS and CRM teams, starting with restaurants and hospitality
                </span>
              </p>
              <h1 className={styles.title}>
                AI agents that act for your users,
                <br />
                <span className={styles.highlight}>
                  live in your product the same day.
                </span>
              </h1>

              <p className={styles.subtitle}>
                <span
                  style={{
                    display: "block",
                    fontWeight: 700,
                  }}
                >
                  Not a chatbot. Your users ask, your APIs do the work, Sageion runs it.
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
                  Each signed-in user gets an assistant that does real work as
                  them, through the APIs you already have. Your developers add a few
                  lines of code and keep their backend. Add as many agents as
                  you need, tailor them per customer and switch one off in a click.
                  Run it in our cloud or on your own servers, with the AI model
                  you choose.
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

                {/* TWO CTAs: try it yourself, or talk to us */}
                <div className={styles.bannerActions}>
                  <a
                    href="https://admin.sageion.com/signup"
                    className={`${styles.learnMoreBtn} ${styles.primaryButton}`}
                  >
                    Start free →
                  </a>

                  <a
                    href="https://admin.sageion.com/schedule_demo"
                    className={`${styles.learnMoreBtn} ${styles.secondaryButton}`}
                  >
                    Book a call
                  </a>
                </div>

                <button
                  type="button"
                  className={styles.demoLink}
                  onClick={() => openVideoModal("api-chaining")}
                >
                  ▶ or watch a short demo
                </button>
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
                Your APIs, a Few Lines of Code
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

"use client";
import { FiServer, FiClock, FiUsers, FiDollarSign, FiShield } from "react-icons/fi";
import { useEffect, useState, useRef } from "react";

import styles from "./HowDiffrentMagicChat.module.css";

export default function HowDiffrentMagicChat() {
  const [activeTab, setActiveTab] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef(null);

  const differentiators = [
    {
      icon: <FiServer size={24} color="#4bcf9e" />,
      title: "Runtime provided",
      gradient: "linear-gradient(135deg, #4bcf9e, #2d9c73)",
      points: [
        "Framework: you build the runtime yourself — the state store, the retry loop, the multi-tenancy layer.",
        "Sageion: it ships built-in. You drop in 2 lines per endpoint and the runtime is already there.",
        "The runtime is the hard part. The framework is the easy part. We sell the hard part.",
      ],
    },
    {
      icon: <FiClock size={24} color="#4bcf9e" />,
      title: "Async + webhooks",
      gradient: "linear-gradient(135deg, #4bcf9e, #3b82f6)",
      points: [
        "Framework: you write the retry logic, the state persistence, the resumption, the correlation IDs.",
        "Sageion: durable pause/resume is a first-class primitive. State lives in DynamoDB with a TTL.",
        "A refund paused for manager approval at 11pm resumes at 9am. No polling. No state loss.",
      ],
    },
    {
      icon: <FiUsers size={24} color="#4bcf9e" />,
      title: "Multi-tenancy",
      gradient: "linear-gradient(135deg, #4bcf9e, #8b5cf6)",
      points: [
        "Framework: you own tenant isolation. One misconfig and the blast radius is every tenant.",
        "Sageion: opt-in attachment model. Nothing auto-inherits. Detach is a single click.",
        "70,000 restaurants share one tenant library. One store leaving doesn't break the rest.",
      ],
    },
    {
      icon: <FiDollarSign size={24} color="#4bcf9e" />,
      title: "Billing & metering",
      gradient: "linear-gradient(135deg, #4bcf9e, #f59e0b)",
      points: [
        "Framework: you build the attribution layer. Every dollar of revenue needs a data pipeline.",
        "Sageion: every execution carries app_name and user_id. The metering export drops onto the CRM's invoice.",
        "Designed for exit. If you leave, your backend still works and your billing history is yours.",
      ],
    },
    {
      icon: <FiShield size={24} color="#4bcf9e" />,
      title: "Deterministic routing",
      gradient: "linear-gradient(135deg, #4bcf9e, #ec489a)",
      points: [
        "Framework: usually LLM-allowed. The model decides the next step. Probabilistic by default.",
        "Sageion: the LLM classifies intent only. The chain branches on the HTTP status code your API returns.",
        "No probabilistic money movement. The audit trail is the API trace. The API is the source of truth.",
      ],
    },
  ];

  const activeDifferentiator = differentiators[activeTab];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % differentiators.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, differentiators.length]);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.scrollY;
        const sectionTop = sectionRef.current.offsetTop;
        const sectionHeight = sectionRef.current.offsetHeight;
        const viewportHeight = window.innerHeight;

        if (
          scrolled + viewportHeight > sectionTop &&
          scrolled < sectionTop + sectionHeight
        ) {
          const progress =
            (scrolled + viewportHeight - sectionTop) /
            (sectionHeight + viewportHeight);
          sectionRef.current.style.setProperty(
            "--scroll-progress",
            Math.min(Math.max(progress, 0), 1)
          );
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [particlePositions, setParticlePositions] = useState([]);

  useEffect(() => {
    const positions = Array(20)
      .fill(null)
      .map(() => `${Math.random() * 100}%`);
    setParticlePositions(positions);
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />
      <div className={styles.bgOrb3} />
      <div className={styles.gridOverlay} />

      <div className={styles.container}>
        {mounted && (
          <div className={styles.particles} suppressHydrationWarning>
            {particlePositions.map((position, i) => (
              <div
                key={i}
                className={styles.particle}
                style={{
                  "--delay": `${i * 0.5}s`,
                  "--duration": `${3 + (i % 5)}s`,
                  "--size": `${3 + (i % 7)}px`,
                  "--start-x": position,
                }}
              />
            ))}
          </div>
        )}

        <h2 className={styles.heading}>
          Runtime vs. Framework
        </h2>

        <div className={styles.tabContainer}>
          <div className={styles.sidebar}>
            {differentiators.map((item, index) => (
              <button
                key={index}
                className={`${styles.tabButton} ${
                  activeTab === index ? styles.activeTab : ""
                }`}
                onClick={() => {
                  setActiveTab(index);
                  setAutoPlay(false);
                }}
                style={{ "--tab-gradient": item.gradient }}
              >
                <span className={styles.tabIcon}>{item.icon}</span>
                <span className={styles.tabTitle}>{item.title}</span>
                {activeTab === index && (
                  <span className={styles.tabActiveIndicator} />
                )}
              </button>
            ))}
          </div>

          <div className={styles.contentPanel} key={activeTab}>
            <div
              className={styles.panelGradient}
              style={{ background: activeDifferentiator.gradient }}
            />
            <div className={styles.panelHeader}>
              <div className={styles.panelIconWrapper}>
                <div className={styles.panelIconRing}>
                  <div className={styles.panelIcon}>
                    {activeDifferentiator.icon}
                  </div>
                </div>
              </div>
              <div>
                <div className={styles.panelBadge}>Key Difference</div>
                <h3 className={styles.panelTitle}>
                  {activeDifferentiator.title}
                </h3>
              </div>
            </div>

            {autoPlay && (
              <div className={styles.progressBar}>
                <div className={styles.progressFill} />
              </div>
            )}

            <ul className={styles.pointsList}>
              {activeDifferentiator.points.map((point, i) => (
                <li key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className={styles.pointIcon}>✦</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className={styles.panelDecoration}>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle
                  cx="60"
                  cy="60"
                  r="58"
                  stroke="rgba(75, 207, 158, 0.1)"
                  strokeWidth="2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="45"
                  stroke="rgba(75, 207, 158, 0.08)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="32"
                  stroke="rgba(75, 207, 158, 0.06)"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.autoPlayIndicator}>
          <button
            className={`${styles.autoPlayBtn} ${autoPlay ? styles.active : ""}`}
            onClick={() => setAutoPlay(!autoPlay)}
          >
            {autoPlay ? "⏸ Pause Auto-rotate" : "▶ Auto-rotate"}
          </button>
        </div>
      </div>
    </section>
  );
}
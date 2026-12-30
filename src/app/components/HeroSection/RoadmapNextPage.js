// src/app/components/HeroSection/RoadmapNextPage.jsx
import React from "react";
import styles from "./RoadmapNextPage.module.css";

export default function RoadmapNextPage() {
  const roadmapItems = [
    {
      icon: "🏢",
      title: "Sageion On-Prem",
      description: "The full platform on your own servers as one Docker Compose stack, with your own domain, mail and database. Licence-based install ownership and invite-only signup.",
      status: "shipped",
    },
    {
      icon: "📥",
      title: "Bulk API Import & Copy an App",
      description: "Create API configs in bulk from cURLs or OpenAPI/Swagger specs, and copy an app with its skills, APIs and chains for the next customer.",
      status: "shipped",
    },
    {
      icon: "📦",
      title: "Take Your Setup With You",
      description: "Download an app or your whole account as one encrypted file and load it again later, in a new account, on your own server or back in the cloud.",
      status: "shipped",
    },
    {
      icon: "🌐",
      title: "Multilingual Guests",
      description: "Guests write in English, Hinglish, Hindi, Spanish and more, and get answers in their own language from the same skills and APIs. Choose your languages in the admin; more move from beta to tested next.",
      status: "shipped",
    },
    {
      icon: "⚙️",
      title: "Start Agents From Your Backend",
      description: "Let your server start a chain on a schedule or when something happens, with no chat message. Today your server can already continue or end a run a user started.",
      status: "planned",
    },
    {
      icon: "🏨",
      title: "Hotels & Stays",
      description: "After restaurants and food service: ready-made skills for hotel restaurants, room service, banquets and front-desk requests, then the rest of hospitality.",
      status: "planned",
    },
    {
      icon: "🌗",
      title: "On-Prem + Hosted AI",
      description: "Run Sageion on your own servers and choose the AI for each job: a local model, a provider with your own key, or Sageion's hosted AI.",
      status: "shipped",
    },
    {
      icon: "🎙️",
      title: "Voice-Enabled AI Chat",
      description: "Speak directly to the AI agent. Native voice input and real-time audio synthesis for a hands-free restaurant operator experience.",
      status: "upcoming",
    },
    {
      icon: "📞",
      title: "PBX / SIP AI Agents",
      description: "Direct SIP trunk integration. The AI agent answers the restaurant phone line, handles reservations, and routes calls deterministically.",
      status: "upcoming",
    },
    {
      icon: "🔌",
      title: "Expanded Connector Library",
      description: "Slack, Microsoft Teams, Google Drive, WhatsApp, Telegram, Twilio and Stripe are live. HubSpot and Salesforce are next — every new connector ships without any UI rebuild.",
      status: "in-progress",
    },
    {
      icon: "🔍",
      title: "Skills for a Whole API",
      description: "Import already turns your API docs into API configs, and AI can draft a skill for one API. Next: draft the skills for a whole spec at once.",
      status: "planned",
    },
  ];

  return (
    <div className={styles.section}>
      {/* Light decorative background elements */}
      <div className={styles.lightBg}>
        <div className={styles.softBlob1} />
        <div className={styles.softBlob2} />
        <div className={styles.dotsPattern} />
      </div>

      <div className={styles.header}>
        <span className={styles.badge}>🚀 ROADMAP</span>
        <h1 className={styles.mainTitle}>What&apos;s next for Sageion?</h1>
        <p className={styles.subtitle}>
          What AI agents can do inside your product today, and what we are building next
        </p>
      </div>

      <div className={styles.timeline}>
        {/* Central vertical line */}
        <div className={styles.timelineLine}>
          <div className={styles.lineProgress} />
        </div>

        {roadmapItems.map((item, idx) => (
          <div
            key={idx}
            className={`${styles.timelineNode} ${styles[item.status]}`}
          >
            {/* Animated connector line between nodes */}
            {idx > 0 && (
              <div className={styles.connectorLine}>
                <div
                  className={styles.connectorProgress}
                  style={{ "--delay": `${idx * 0.3}s` }}
                />
              </div>
            )}

            <div className={styles.nodeMarker}>
              <div className={styles.markerRing}>
                <span className={styles.nodeIcon}>{item.icon}</span>
              </div>
              <div className={styles.nodePulse} />
              <div className={styles.markerGlow} />
            </div>

            <div className={styles.nodeContent}>
              <div className={styles.nodeHeader}>
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
              <div className={styles.nodeStatus}>
                <span
                  className={`${styles.statusBadge} ${styles[item.status]}`}
                >
                  {item.status === "shipped"
                    ? "✅ Shipped"
                    : item.status === "upcoming"
                    ? "🔜 Upcoming"
                    : item.status === "in-progress"
                      ? "⚡ In Progress"
                      : "📋 Planned"}
                </span>
              </div>
              <div className={styles.cardAccent} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footerNote}>
        <div className={styles.noteIcon}>💡</div>
        <p>
          Our roadmap is shaped by user feedback and emerging AI innovation — ensuring
          Sageion evolves with your restaurant operations. See everything we have
          shipped on the <a href="/whats-new/">What's New</a> page.
        </p>
      </div>
    </div>
  );
}
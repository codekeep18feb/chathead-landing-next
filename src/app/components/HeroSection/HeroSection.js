"use client";

import React, { useState } from "react";
import { preload } from "react-dom";
import styles from "./HeroSection.module.css";
import ProductClip from "../shared/ProductClip";
import VideoModal from "../shared/VideoModal";
import { VIDEO_CATALOG } from "../shared/videoCatalog";

/* One message, one picture (LAND-92): what it is, what it does, two buttons and a real run.
   Anything else belongs in FACTS below the hero, or further down the page. */
const FACTS = [
  {
    title: "As the signed-in user",
    body: "Each agent has that user's own access, never more.",
  },
  {
    title: "With the APIs you have",
    body: "Your developers add a few lines of code and keep their backend.",
  },
  {
    title: "Shaped for each customer",
    body: "Tailor an agent per customer, or switch one off in a click.",
  },
  {
    title: "Our cloud or your servers",
    body: "With the AI model you choose.",
    href: "/deployment/",
    link: "On-Prem is here",
  },
];

const HeroSection = () => {
  // The largest thing on the first screen: fetch it with the page, not after the styles
  preload("/clips/hero-run.webp", { as: "image", fetchPriority: "high" });

  const [watching, setWatching] = useState(false);
  const [replay, setReplay] = useState(0);
  const video = VIDEO_CATALOG["webhook-async"];

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.words}>
          <a href="/crm-controlled-agent-runtime/" className={styles.category}>
            The CRM-Controlled Agent Runtime
          </a>

          <h1 className={styles.title}>
            AI agents that act for your users,{" "}
            <span>live in your product the same day.</span>
          </h1>

          <p className={styles.lead}>
            For vertical SaaS and CRM teams. Your users ask, your APIs do the
            work, Sageion runs it.
          </p>

          <div className={styles.actions}>
            <a href="https://admin.sageion.com/signup" className={styles.primary}>
              Start free →
            </a>
            <a href="https://admin.sageion.com/schedule_demo" className={styles.secondary}>
              Book a call
            </a>
          </div>
        </div>

        <button
          type="button"
          className={styles.stage}
          onClick={() => setWatching(true)}
          onMouseEnter={() => setReplay((n) => n + 1)}
        >
          <span className={styles.frame}>
            {/* The CRM behind, the chat enlarged in front: both from demo_9 (LAND-93) */}
            <ProductClip name="hero-run" width={1200} height={900} className={styles.clip} replay={replay} />
          </span>
          <span className={styles.caption}>
            <span>A real run inside a CRM: two API calls, then a manager&apos;s approval.</span>
            <strong>▶ Watch · {video.duration}</strong>
          </span>
        </button>
      </div>

      <ul className={styles.facts}>
        {FACTS.map((f) => (
          <li key={f.title}>
            <strong>{f.title}</strong>
            <span>
              {f.body} {f.href && <a href={f.href}>{f.link} →</a>}
            </span>
          </li>
        ))}
      </ul>

      <VideoModal video={watching ? video : null} onClose={() => setWatching(false)} />
    </section>
  );
};

export default HeroSection;

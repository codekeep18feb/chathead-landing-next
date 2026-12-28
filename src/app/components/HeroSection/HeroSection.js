"use client";

import React, { useRef, useState } from "react";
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

/* Pick a request and watch it run (LAND-91). `demo` is the page of the live demo where a visitor can
   type the same thing. */
const RUNS = [
  {
    ask: "Reorder rice",
    clip: "hero-run",
    size: [1200, 900],
    video: "webhook-async",
    demo: "demo_9",
    what: "Two API calls, then it waits for a manager's approval.",
  },
  {
    ask: "Order 10 kg of chicken",
    clip: "create-record",
    size: [740, 600],
    video: "create-record",
    demo: "demo_5",
    what: "One sentence fills the form. The user checks it before anything is saved.",
  },
  {
    ask: "Approve order PO-1042",
    clip: "card-buttons",
    size: [740, 600],
    video: "card-buttons",
    demo: "demo_7",
    what: "The order comes back as a card. Its buttons call your API.",
  },
];

const HeroSection = () => {
  // The largest thing on the first screen: fetch it with the page, not after the styles
  preload("/clips/hero-run.webp", { as: "image", fetchPriority: "high" });

  const [watching, setWatching] = useState(false);
  const [replay, setReplay] = useState(0);
  const [picked, setPicked] = useState(0);
  const stage = useRef(null);
  const run = RUNS[picked];

  const pick = (i) => {
    // A new clip starts by itself once it is on screen; on a phone it is still below the buttons
    setReplay(i === picked ? replay + 1 : 0);
    setPicked(i);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.current.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  };
  const video = VIDEO_CATALOG[run.video];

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

        <div className={styles.show}>
          <div className={styles.asks} role="group" aria-label="Pick a request and watch it run">
            {RUNS.map((r, i) => (
              <button
                key={r.clip}
                type="button"
                className={styles.ask}
                aria-pressed={i === picked}
                onClick={() => pick(i)}
              >
                {r.ask}
              </button>
            ))}
          </div>

          <button
            ref={stage}
            type="button"
            className={styles.stage}
            aria-label={`Watch with sound: ${video.title}, ${video.duration}`}
            onClick={() => setWatching(true)}
            onMouseEnter={() => setReplay((n) => n + 1)}
          >
            <span className={styles.frame}>
              {/* Recorded in the demo CRM (LAND-93), not drawn */}
              <ProductClip
                key={run.clip}
                name={run.clip}
                width={run.size[0]}
                height={run.size[1]}
                className={`${styles.clip} ${run.size[0] === 740 ? styles.chatOnly : ""}`}
                replay={replay}
              />
            </span>
          </button>

          <div className={styles.caption}>
            <p aria-live="polite">{run.what}</p>
            <span>
              <button type="button" onClick={() => setWatching(true)}>
                ▶ Watch · {video.duration}
              </button>
              <a href={`https://demo.sageion.com/demos/${run.demo}`} target="_blank" rel="noopener noreferrer">
                Try it yourself →
              </a>
            </span>
          </div>
        </div>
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

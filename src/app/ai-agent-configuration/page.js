"use client";
import React from "react";
import { useRouter } from "next/navigation";

import styles from "./AiAgentWorkflowInfo.module.css";
import HeroSection from "../components/reuseableComponents/HeroSection";
import CardsReuse from "../components/reuseableComponents/CardsReuse";
import ReusableCTASection from "../components/reuseableComponents/ReusableCTASection";
import DevEffort from "../components/shared/DevEffort";

// ─── Value Props (Focus on Outcomes) ─────────────────────────────
const VALUE_PROPS = [
  {
    icon: "🎯",
    title: "Intent‑Aware API Orchestration",
    description:
      "Every user message is instantly mapped to the right backend action. One intent can trigger a single API, a chain of APIs, or an entire workflow – all without custom code.",
    stat: "2 min",
    statLabel: "Avg. Setup Time",
  },
  {
    icon: "🔗",
    title: "One Config, Infinite Reuse",
    description:
      "Define your API connection once, then reuse it across any intent or workflow. Your AI agent grows smarter with every integration, not more complex.",
    stat: "1:Many",
    statLabel: "Config Reuse",
  },
  {
    icon: "⚡",
    title: "Single API or Chained APIs",
    description:
      "Connect a single endpoint for simple tasks, or chain multiple APIs together for complex workflows. Handle dependencies seamlessly – all from one place.",
    stat: "Any",
    statLabel: "API Complexity",
  },
  {
    icon: "🛡️",
    title: "Authenticated & Unauthenticated Support",
    description:
      "Whether your APIs use API keys, Bearer tokens, JWT, or custom headers – we handle it. No middleware, no proxy servers, no extra config.",
    stat: "All",
    statLabel: "Auth Methods",
  },

  // ⭐ [LEADGEN_FLAG] Hidden until `leadgen` is re-enabled in global feature flags.
  // {
  //   icon: "🤖",
  //   title: "From Lead Gen to Transactional",
  //   description:
  //     "The same API configuration powers both your AI bot and your Lead Generation bot. Collect leads, process bookings, or execute complex actions – all from one place.",
  //   stat: "2x",
  //   statLabel: "Faster Launch",
  // },
  
  {
    icon: "📋",
    title: "One‑Click cURL Import",
    description:
      "Don't waste time writing configuration. Paste your cURL command – we parse it automatically. Headers, payload, variables – everything just works.",
    stat: "< 1 min",
    statLabel: "Import Time",
  },
];

// ─── Problem / Solution ────────────────────────────────────────────
const PROBLEM_SOLUTION = [
  {
    problem: "Your chatbot can chat, but it can't actually do anything.",
    solution:
      "Our platform connects your AI agent directly to your backend APIs. Booking rooms, checking availability, placing orders – all handled automatically.",
  },
  {
    problem: "Every new integration means weeks of development.",
    solution:
      "Paste a cURL command once, map it to an intent. Done. The entire process takes minutes, not weeks.",
  },
  {
    problem: "Authentication and security are a nightmare.",
    solution:
      "We support API keys, Bearer tokens, JWT, custom headers, and even in-chat OTP authentication out of the box. No proxies, no middleware – just secure, direct connections.",
  },
];

// ─── Benefits ──────────────────────────────────────────────────────
const BENEFITS = [
  {
    icon: "🎯",
    title: "Intent-Aware Routing",
    description:
      "Automatically detects user intent and routes it to the right API call – no manual mapping required.",
  },
  {
    icon: "🔗",
    title: "Zero-Code Integration",
    description:
      "No middleware and no code per API. Connect your APIs from the dashboard.",
  },
  {
    icon: "⚡",
    title: "Chain Multiple APIs",
    description:
      "Link APIs together in sequence. The output of one becomes the input of the next – perfect for complex workflows.",
  },
  {
    icon: "🛡️",
    title: "Enterprise Security",
    description:
      "JWT tokens, strict auth modes, and session-level isolation built right in. Your data stays secure.",
  },
  {
    icon: "📋",
    title: "cURL Importer",
    description:
      "Paste any cURL command and we auto‑configure the entire API call. Headers, payload, variables – all parsed for you.",
  },
  {
    icon: "♻️",
    title: "Unified Config",
    description:
      "Use the same API config across all your AI intents and workflows. One setup, infinite use cases.",
  },

  // ⭐ [LEADGEN_FLAG] Hidden until `leadgen` is re-enabled in global feature flags.
  // {
  //   icon: "🚀",
  //   title: "Instant Lead Gen",
  //   description:
  //     "Connect lead forms directly to your backend. No separate integration required – your existing API config handles everything.",
  // },

  {
    icon: "🔄",
    title: "Auth‑Ready",
    description:
      "Supports API keys, Bearer tokens, JWT, custom headers, and in-chat OTP flows. Your auth stays as it is.",
  },
];

// ─── How It Works ──────────────────────────────────────────────────
const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Paste Your cURL",
    description:
      "Copy the cURL command from your API documentation. Paste it into our importer – we parse everything automatically.",
  },
  {
    step: "2",
    title: "Map to an Intent",
    description:
      "Select which user intent triggers this API call. Want to chain multiple APIs? Just add more calls in sequence.",
  },
  {
    step: "3",
    title: "Deploy & Go Live",
    description:
      "Your AI agent now executes real actions. Use the same config for any workflow, form, or intent – all from one place.",
  },
];

// ─── Component ─────────────────────────────────────────────────────
const AiAgentWorkflowInfo = () => {
  const router = useRouter();

  return (
    <section className={styles.container}>
      {/* ─── Hero Section ─────────────────────────────────────────────── */}
      <HeroSection
        title="Turn Your APIs Into"
        highlightedText="Agents That Do the Work"
        subtitle="Connect the APIs you already have, one at a time or as a chain, and decide what each agent may do. All from a dashboard."
        onPrimaryClick={() => router.push("/platform/")}
        onSecondaryClick={() => router.push("/contact_us/")}
      />

      {/* ─── Problem / Solution ───────────────────────────────────────── */}
      <section className={styles.problemSolution}>
        <h2 className={styles.sectionTitle}>
          The Gap Between{" "}
          <span className={styles.highlight}>Chatbots and Business</span>{" "}
          Outcomes
        </h2>

        <div className={styles.problemGridModern}>
          {PROBLEM_SOLUTION.map((item, i) => (
            <div key={i} className={styles.problemCardModern}>
              <div className={styles.problemImageWrapper}>
                <img
                  src={`/images/problem${i + 1}.jpg`}
                  alt={`Problem illustration ${i + 1}`}
                  className={styles.problemImageModern}
                />
                <div className={styles.problemTextOverlay}>
                  <div className={styles.problemBadge}>❌ PROBLEM</div>
                  <p className={styles.problemQuote}>"{item.problem}"</p>
                </div>
              </div>
              <div className={styles.solutionArrow}>
                <div className={styles.arrowIcon}>↓</div>
                <div className={styles.solutionBadge}>✅ SOLUTION</div>
              </div>
              <p className={styles.solutionTextModern}>{item.solution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ────────────────────────────────────────────── */}
      <section className={styles.howItWorksSection}>
        <h2 className={styles.sectionTitle}>
          Get Started in{" "}
          <span className={styles.highlight}>3 Simple Steps</span>
        </h2>

        <p className={styles.sectionSubtitle}>
          No middleware to host and no code per API. Just your API and our
          platform.
        </p>
        <div className={styles.howItWorksGrid}>
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className={styles.howItWorksCard}>
              <div className={styles.howItWorksStep}>{item.step}</div>
              <h3 className={styles.howItWorksTitle}>{item.title}</h3>
              <p className={styles.howItWorksDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Value Props ──────────────────────────────────────────────── */}
      <CardsReuse
        title="Designed for Developers, Built for Everyone"
        subtitle="Connect your APIs in minutes. Reuse them everywhere. No engineering sprint required."
        items={VALUE_PROPS}
        columns={3}
        showStats={false}
      />

      <DevEffort page="workflows" />

      {/* ─── Secondary Auth Highlight (NEW) ───────────────────────────── */}
      <section className={styles.secondaryAuthSection}>
        <div className={styles.secondaryAuthContent}>
          <div className={styles.secondaryAuthText}>
            <span className={styles.sectionBadge}>🔐 Zero-Friction Security</span>
            <h2 className={styles.sectionTitle}>
              Don't force users to log into the CRM.
              <br />
              <span className={styles.highlight}>Authenticate inside the chat.</span>
            </h2>
            <p className={styles.secondaryAuthDesc}>
              Your Restaurant owners shouldn't have to jump through hoops just to approve a refund. 
              With secondary sign-in, users can prove who they are inside the AI 
              chat with a one-time code.
            </p>
            <ul className={styles.secondaryAuthList}>
              <li>
                <strong>Built in, two endpoints to add:</strong> one sends the code, one checks it. The chat asks for the email, takes the code, and then does what the user asked for.
              </li>
              <li>
                <strong>One code, several actions:</strong> after that, protected actions run without another code until the page is loaded again.
              </li>
              <li>
                <strong>Separate from the CRM session:</strong> They do not need to be logged in to your CRM to use the agent.
              </li>
            </ul>
          </div>
          <div className={styles.secondaryAuthVisual}>
            <div className={styles.authFlowCard}>
              <div className={styles.authFlowStep}>
                <span className={styles.authStepNum}>1</span>
                <div>
                  <strong>User asks to issue refund</strong>
                  <span>Intent: Refund Request</span>
                </div>
              </div>
              <div className={styles.authFlowStep}>
                <span className={styles.authStepNum}>2</span>
                <div>
                  <strong>Agent detects auth required</strong>
                  <span>Prompts user for OTP in chat</span>
                </div>
              </div>
              <div className={styles.authFlowStep}>
                <span className={styles.authStepNum}>3</span>
                <div>
                  <strong>User verifies OTP</strong>
                  <span>Session token generated securely</span>
                </div>
              </div>
              <div className={styles.authFlowStepSuccess}>
                <span>✅</span>
                <div>
                  <strong>Refund executed</strong>
                  <span>API called as that user</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Benefits ──────────────────────────────────────────────────── */}
      <section className={styles.valuePrpWrap}>
        <div className={styles.benefitsStickyNote}>
          <h2 className={styles.sectionTitle}>
            Built for Teams,{" "}
            <span className={styles.highlight}>Not Just Engineers</span>
          </h2>

          <p className={styles.benefitsSubtitle}>
            Eight capabilities that make the difference
          </p>
        </div>
        <div className={styles.benefitsZigzagContainer}>
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className={`${styles.benefitsZigzagItem} ${i % 2 === 0 ? styles.benefitsLeft : styles.benefitsRight}`}
            >
              <div className={styles.benefitsVisualBlock}>
                <div className={styles.benefitsIconCircle}>
                  <span className={styles.benefitsIcon}>{b.icon}</span>
                </div>
                <div className={styles.benefitsLineConnector} />
              </div>
              <div className={styles.benefitsContentBlock}>
                <div className={styles.benefitsStepBadge}>FEATURE {i + 1}</div>
                <h3 className={styles.benefitsStepTitle}>{b.title}</h3>
                <p className={styles.benefitsStepText}>{b.description}</p>
                <div className={styles.benefitsArrow} />
              </div>
            </div>
          ))}
        </div>
      </section>



      <ReusableCTASection />

    </section>
  );
};

export default AiAgentWorkflowInfo;
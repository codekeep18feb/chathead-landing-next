
"use client";

import React, { useState } from "react";
import styles from "./PricingPlansPage.module.css";

const PricingPlansPage = () => {
  const [hoveredRow, setHoveredRow] = useState(null);

  return (
    <section className={styles.section}>
      <div className={styles.paperTexture} />

      <div className={styles.staples}>
        <div className={styles.staple} />
        <div className={styles.staple} />
        <div className={styles.staple} />
        <div className={styles.staple} />
      </div>

      <div className={styles.header}>
        <h2 className={styles.mainTitle}>
          Runtime Pricing{" "}<span className={styles.cursor}></span>That Scales
        </h2>

        <p>
          Start with a pilot. Scale to production. Give your customers AI agents
          powered by your existing APIs, with dynamic interfaces and workflows
          that can run beyond a single request.
        </p>
      </div>

      <div className={styles.annualTerminal}>
        <div className={styles.annualCard}>
          <span className={styles.annualEmoji}>📅</span>
          <div>
            <strong>Yearly Runtime</strong> is ₹1,43,990, about 20% less than paying monthly.
          </div>
          <span className={styles.annualChip}>SAVE 20%</span>
        </div>
      </div>

      <div className={styles.cardTableWrapper}>
        <div className={styles.magneticStripOverlay} />

        <table className={styles.terminalTable}>
          <thead>
            <tr>
              <th>PLAN</th>
              <th>BEST FOR</th>
              <th>MONTHLY PRICE</th>
              <th>KEY HIGHLIGHTS</th>
              <th><span style={{ position: "absolute", clipPath: "inset(50%)" }}>GET STARTED</span></th>
            </tr>
          </thead>

          <tbody>
            {/* FREE */}
            <tr
              className={styles.cardRow}
              onMouseEnter={() => setHoveredRow(0)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <td className={styles.planCell}>
                <div
                  className={styles.cardIconWrapper}
                  style={{ background: "#F3F4F6" }}
                >
                  <span className={styles.cardIcon}>🚀</span>
                </div>

                <div className={styles.cardName}>
                  <strong>Pilot</strong>
                </div>
              </td>

              <td className={styles.bestForCell}>
                Trying agents on one venue
              </td>

              <td className={styles.priceTerminal}>
                <span className={styles.currencySymbol}>₹</span>
                <span className={styles.priceNumber}>0</span>
                <span className={styles.priceSlash}>/</span>
                <span className={styles.pricePeriod}>forever</span>
              </td>

              <td className={styles.highlightCell}>
                1 App · 25 monthly active users · 50 AI messages · 100
                invocations a month · Unlimited API configs, chains & skills*
              </td>

              <td className={styles.actionCell}>
                <button
                  className={styles.swipeBtn}
                  style={{ "--btn-color": "#9CA3AF" }}
                  onClick={() => (window.location.href = "https://admin.sageion.com/signup")}
                >
                  <span>Start Free</span>
                  <span className={styles.swipeArrow}>→</span>
                </button>
              </td>
            </tr>

            {/* RUNTIME */}
            <tr
              className={`${styles.cardRow} ${styles.popularRow}`}
              onMouseEnter={() => setHoveredRow(1)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <td className={styles.planCell}>
                <div
                  className={styles.cardIconWrapper}
                  style={{ background: "#ECFDF5" }}
                >
                  <span className={styles.cardIcon}>⚡</span>
                </div>

                <div className={styles.cardName}>
                  <strong>Runtime</strong>
                  <span className={styles.cardChip}>🔥</span>
                </div>
              </td>

              <td className={styles.bestForCell}>
                Restaurants, hotels & groups running agents live
              </td>

              <td className={styles.priceTerminal}>
                <span className={styles.currencySymbol}>₹</span>
                <span className={styles.priceNumber}>14,999</span>
                <span className={styles.priceSlash}>/</span>
                <span className={styles.pricePeriod}>month</span>
              </td>

              <td className={styles.highlightCell}>
                25 Apps · 5,000 monthly active users · 7,500 AI messages ·
                25,000 invocations a month · 10 team members · Top-up packs
                from ₹1,500 · Priority support
              </td>

              <td className={styles.actionCell}>
                <button
                  className={styles.swipeBtn}
                  style={{ "--btn-color": "#4BCF9E" }}
                  onClick={() => (window.location.href = "https://admin.sageion.com/pricing")}
                >
                  <span>Start Shipping</span>
                  <span className={styles.swipeArrow}>→</span>
                </button>
              </td>
            </tr>

            {/* ENTERPRISE */}
            <tr
              className={styles.cardRow}
              onMouseEnter={() => setHoveredRow(2)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <td className={styles.planCell}>
                <div
                  className={styles.cardIconWrapper}
                  style={{ background: "#EEF2FF" }}
                >
                  <span className={styles.cardIcon}>🏢</span>
                </div>

                <div className={styles.cardName}>
                  <strong>Dedicated</strong>
                </div>
              </td>

              <td className={styles.bestForCell}>
                Chains, groups & larger platforms
              </td>

              <td className={styles.priceTerminal}>
                <span className={styles.priceNumber} style={{ fontSize: "16px" }}>
                  Custom
                </span>

                <span
                  style={{
                    fontSize: "11px",
                    display: "block",
                    color: "#6b7280",
                    marginTop: "4px",
                  }}
                >
                  Annual contract
                </span>
              </td>

              <td className={styles.highlightCell}>
                Sized to you: apps, users and AI messages agreed in your
                contract · Up to 50 team members · Custom SLA · Dedicated account
                manager · 24/7 support for urgent problems
              </td>

              <td className={styles.actionCell}>
                <button
                  className={styles.swipeBtn}
                  style={{ "--btn-color": "#6366F1" }}
                  onClick={() => (window.location.href = "/contact_us/")}
                >
                  <span>Talk to Us</span>
                  <span className={styles.swipeArrow}>→</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div className={styles.cardFooterStrip}>
          <div className={styles.visaLines}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={styles.securityBadge}>
            <span>🔒</span> Customer-Owned Data · Secure Execution · No LLM
            Token Bills · Prices in INR
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlansPage;

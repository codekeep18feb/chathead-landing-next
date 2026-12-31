"use client";

import React, { useRef, useState } from "react";
import styles from "./pricing.module.css";
import ComparisonTable from "./ComparisonTable";
import OnPremLicences from "./OnPremLicences";
import BeforeYouDecide from "./BeforeYouDecide";
import DevEffort from "../components/shared/DevEffort";

function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const comparisonRef = useRef(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const scrollToComparison = () => {
    comparisonRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Same plans and prices as the admin checkout (BillingHandler decides the
  // charge). Pilot = BASIC, Runtime = ADVANCE2, Dedicated = ADVANCE4.
  const RUNTIME_PRICES = { monthly: 14999, yearly: 143990 };
  const yearlySaving = Math.round((1 - RUNTIME_PRICES.yearly / (RUNTIME_PRICES.monthly * 12)) * 100);
  const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

  const displayPlans = [
    {
      key: "pilot",
      type: "Pilot",
      icon: "🧪",
      color: "#10b981",
      popular: false,
      free: true,
      cta: "Start Free",
      href: "https://admin.sageion.com/signup",
      description: "Try AI agents on one app, free.",
      badge: null,
      keyFeatures: [
        "25 Monthly Active Users",
        "50 AI Messages / month",
        "100 Invocations / month",
        "1 App",
        "1 Team Member",
        "No Cap on API Configs, Chains & Skills*",
        "Bulk cURL & OpenAPI Import",
        "Run & Test from the Dashboard",
        "All Connectors",
      ],
    },
    {
      key: "runtime",
      type: "Runtime",
      icon: "⚡",
      color: "#4d6bdf",
      popular: true,
      free: false,
      cta: "Choose Runtime",
      href: "https://admin.sageion.com/pricing",
      description: "AI agents running live for your users, staff and managers.",
      badge: "Most Popular",
      keyFeatures: [
        "5,000 Monthly Active Users",
        "7,500 AI Messages / month",
        "25,000 Invocations / month",
        "25 Apps, Copy an App for Each Client",
        "Your Own AI Keys & a Backup Model",
        "10 Team Members",
        "Everything in Pilot",
        "Roles & Permissions for Your Team",
        "Remove \"Powered by Sageion\"",
        "Top-up Packs from ₹1,500",
        "Priority Support",
      ],
    },
    {
      key: "dedicated",
      type: "Dedicated",
      icon: "🏢",
      color: "#7c3aed",
      popular: false,
      free: false,
      cta: "Talk to Us",
      href: "/contact_us/",
      description: "Larger platforms with their own volumes, contracts or servers.",
      badge: null,
      keyFeatures: [
        "Sized to You: Apps, Users & AI Messages Agreed in Your Contract",
        "Up to 50 Team Members",
        "Custom SLA",
        "24/7 Support for Urgent Problems",
        "Dedicated Account Manager",
      ],
    },
  ];

  return (
    <div className={styles.pricingPage}>
      {/* ===== HEADER ===== */}
      <div className={styles.headerSection}>
        <div className={styles.headerContent}>
          <h1>The CRM-Controlled Agent <span>Runtime</span></h1>
          <p>Turn your product's APIs into AI agents that act for your users, staff and managers. Plans scale with what your agents do, with no hidden LLM token bills.</p>
        </div>

        {/* Value Props */}
        <div className={styles.valueProps}>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>🔌</span>
            <span>API-first. Connect anything.</span>
          </div>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>⚡</span>
            <span>No per-token AI bills</span>
          </div>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>🌍</span>
            <span>Hosted in the US or India.</span>
          </div>
        </div>
      </div>

      {/* ===== BILLING TOGGLE ===== */}
      <div className={styles.billingToggle}>
        <button
          className={`${styles.toggleBtn} ${billingCycle === "monthly" ? styles.activeToggle : ""}`}
          onClick={() => setBillingCycle("monthly")}
        >
          Monthly
        </button>
        <button
          className={`${styles.toggleBtn} ${billingCycle === "yearly" ? styles.activeToggle : ""}`}
          onClick={() => setBillingCycle("yearly")}
        >
          Yearly <span className={styles.saveBadge}>Save {yearlySaving}%</span>
        </button>
      </div>

      {/* ===== PRICING CARDS ===== */}
      <div className={styles.pricingCards}>
        {displayPlans.map((plan) => {
          const isGrowth = plan.popular;
          const isEnterprise = plan.key === "dedicated";
          const isHovered = hoveredPlan === plan.key;

          return (
            <div
              key={plan.key}
              className={`${styles.pricingCard} ${isGrowth ? styles.popularCard : ""} ${isEnterprise ? styles.enterpriseCard : ""}`}
              style={{
                borderColor: isHovered ? plan.color : "transparent",
              }}
              onMouseEnter={() => setHoveredPlan(plan.key)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {plan.badge && (
                <div className={styles.cardBadge} style={{ background: plan.color }}>
                  {plan.badge}
                </div>
              )}

              <div className={styles.cardHeader}>
                <div className={styles.planIcon}>{plan.icon}</div>
                <h2 className={styles.planName}>{plan.type}</h2>
                <div className={styles.planPrice}>
                  {plan.free ? (
                    <span className={styles.freePrice}>Free</span>
                  ) : isEnterprise ? (
                    <span className={styles.customPrice}>Custom</span>
                  ) : (
                    <>
                      <span className={styles.priceAmount}>{inr(RUNTIME_PRICES[billingCycle])}</span>
                      <span className={styles.pricePeriod}>/{billingCycle === "monthly" ? "month" : "year"}</span>
                    </>
                  )}
                </div>
                <p className={styles.planDescription}>{plan.description}</p>
              </div>

              <ul className={styles.keyFeatures}>
                {plan.keyFeatures.map((feature, idx) => (
                  <li key={idx}>
                    <span className={styles.featureCheck}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`${styles.ctaButton} ${isGrowth ? styles.primaryCta : ""}`}
                style={{
                  background: isGrowth ? plan.color : (isEnterprise ? "#7c3aed" : "#e5e7eb"),
                  color: isGrowth || isEnterprise ? "white" : "#1f2937",
                }}
                onClick={() => {
                  window.location.href = plan.href;
                }}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      <p className={styles.fairUseNote}>
        * Fair use: API configs, chains, skills and webhooks are not capped on any plan. Plans are metered on monthly active users, AI messages and invocations.
        <br />
        Allowances renew every month on your billing date. Prices in INR; international cards are charged in INR and converted by your bank.
      </p>

      {/* Same rule as BillingHandler UPGRADE_POLICY (apply_checkout_plan). */}
      <div className={styles.upgradePolicy}>
        <span className={styles.upgradePolicyIcon}>🔄</span>
        <div>
          <strong>Changing plans?</strong> Your new plan starts today at its full price, and anything you
          hadn&apos;t used from your old plan (AI messages and invocations) is added to your first month.
          Top-ups you bought stay yours.
        </div>
      </div>

      <DevEffort page="pricing" />

      {/* ===== ON-PREM LICENCES ===== */}
      <OnPremLicences />

      <BeforeYouDecide />

      {/* ===== SEE ALL FEATURES ===== */}
      <div className={styles.seeAllWrapper}>
        <button onClick={scrollToComparison} className={styles.seeAllButton}>
          Compare All Features →
        </button>
      </div>

      {/* ===== COMPARISON TABLE ===== */}
      <div ref={comparisonRef}>
        <ComparisonTable />
      </div>
    </div>
  );
}

export default Pricing;
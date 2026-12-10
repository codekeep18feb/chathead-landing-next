"use client";

import React, { useRef, useState } from "react";
import styles from "./pricing.module.css";
import ComparisonTable from "./ComparisonTable";

function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [growthMessageLimit, setGrowthMessageLimit] = useState(7500);
  const [scaleMessageLimit, setScaleMessageLimit] = useState(30000);
  const comparisonRef = useRef(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const scrollToComparison = () => {
    comparisonRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const calculateGrowthPrice = (basePrice, messages) => {
    const baseMessages = 7500;
    if (messages <= baseMessages) return basePrice;
    const increment = 4;
    const extraMessages = messages - baseMessages;
    return basePrice + Math.ceil(extraMessages / 1000) * increment;
  };

  const calculateScalePrice = (basePrice, messages) => {
    const baseMessages = 30000;
    if (messages <= baseMessages) return basePrice;
    const increment = 3;
    const extraMessages = messages - baseMessages;
    return basePrice + Math.ceil(extraMessages / 1000) * increment;
  };

  const pricingData = {
    monthly: {
      launch: { regular: 0, promo: 0 },
      starter: { regular: 79, promo: 55 },
      growth: {
        regular: {
          basePrice: 199,
          getPrice: (messages) => calculateGrowthPrice(199, messages),
          getDisplay: (messages) => `$${calculateGrowthPrice(199, messages).toFixed(0)}/month`
        },
        promo: {
          basePrice: 139,
          getPrice: (messages) => calculateGrowthPrice(139, messages),
          getDisplay: (messages) => `$${calculateGrowthPrice(139, messages).toFixed(0)}/month`
        }
      },
      scale: {
        regular: {
          basePrice: 499,
          getPrice: (messages) => calculateScalePrice(499, messages),
          getDisplay: (messages) => `$${calculateScalePrice(499, messages).toFixed(0)}/month`
        },
        promo: {
          basePrice: 349,
          getPrice: (messages) => calculateScalePrice(349, messages),
          getDisplay: (messages) => `$${calculateScalePrice(349, messages).toFixed(0)}/month`
        }
      },
      enterprise: {
        regular: "Custom Pricing",
        promo: "Custom Pricing"
      }
    },
    yearly: {
      launch: { regular: 0, promo: 0 },
      starter: { regular: 790, promo: 550 },
      growth: {
        regular: {
          basePrice: 1990,
          getPrice: (messages) => calculateGrowthPrice(1990, messages),
          getDisplay: (messages) => `$${calculateGrowthPrice(1990, messages).toFixed(0)}/year`
        },
        promo: {
          basePrice: 1390,
          getPrice: (messages) => calculateGrowthPrice(1390, messages),
          getDisplay: (messages) => `$${calculateGrowthPrice(1390, messages).toFixed(0)}/year`
        }
      },
      scale: {
        regular: {
          basePrice: 4990,
          getPrice: (messages) => calculateScalePrice(4990, messages),
          getDisplay: (messages) => `$${calculateScalePrice(4990, messages).toFixed(0)}/year`
        },
        promo: {
          basePrice: 3490,
          getPrice: (messages) => calculateScalePrice(3490, messages),
          getDisplay: (messages) => `$${calculateScalePrice(3490, messages).toFixed(0)}/year`
        }
      },
      enterprise: {
        regular: "Contact Us",
        promo: "Contact Us"
      }
    },
  };

  const getPriceDisplay = (plan) => {
    if (plan.isFree) return "Free forever";
    if (plan.isEnterprise) return pricingData[billingCycle].enterprise.regular;

    const priceData = pricingData[billingCycle][plan.planCode.toLowerCase()];

    if (plan.hasMessageSlider) {
      const messages = plan.isScalePlan ? scaleMessageLimit : growthMessageLimit;
      const displayPrice = priceData.regular.getDisplay(messages);
      return displayPrice;
    } else {
      return `$${priceData.regular.toLocaleString()}/${billingCycle === 'monthly' ? 'month' : 'year'}`;
    }
  };

  const formatMessageLimit = (limit) => {
    if (limit >= 1000000) return `${(limit / 1000000).toFixed(1)}M`;
    if (limit >= 1000) return `${(limit / 1000).toFixed(1)}k`;
    return limit.toString();
  };

  const handleGrowthMessageLimitChange = (event) => {
    setGrowthMessageLimit(Number(event.target.value));
  };

  const handleScaleMessageLimitChange = (event) => {
    setScaleMessageLimit(Number(event.target.value));
  };

  const getSliderProgress = (value, min, max) => {
    return ((value - min) / (max - min)) * 100;
  };

  const displayPlans = [
    {
      key: "launch",
      type: "Launch",
      icon: "🚀",
      color: "#10b981",
      bgColor: "#ecfdf5",
      popular: false,
      free: true,
      price: "Free",
      cta: "Start Free",
      description: "Perfect for testing AI agents & early-stage projects.",
      badge: null,
      keyFeatures: [
        "25 Active Users",
        "3 Intents/Skills",
        "2 API Configs",
        "2 Chains",
        "50 AI Messages/mo",
        "100 Invocations/mo",
        "1 App",
        "Multi-Admin",
      ],
    },
    {
      key: "starter",
      type: "Starter",
      icon: "🌟",
      color: "#f59e0b",
      bgColor: "#fffbeb",
      popular: false,
      free: false,
      price: "$79",
      cta: "Choose Starter",
      description: "Complete AI agent platform for growing businesses.",
      badge: "Best Value",
      keyFeatures: [
        "500 Active Users",
        "10 Intents/Skills",
        "5 API Configs",
        "3 Chains",
        "1,250 AI Messages/mo",
        "1,000 Invocations/mo",
        "3 Apps",
        "Remove Branding",
      ],
    },
    {
      key: "growth",
      type: "Growth",
      icon: "🌱",
      color: "#4d6bdf",
      bgColor: "#eef2ff",
      popular: true,
      free: false,
      price: "$199",
      cta: "Choose Growth",
      description: "For SaaS & SMBs scaling their AI operations.",
      badge: "Most Popular",
      keyFeatures: [
        "2,500 Active Users",
        "30 Intents/Skills",
        "20 API Configs",
        "15 Chains",
        "7,500 AI Messages/mo",
        "5,000 Invocations/mo",
        "10 Apps",
        "Multi-Admin + RBAC",
      ],
    },
    {
      key: "scale",
      type: "Scale",
      icon: "⚡",
      color: "#059669",
      bgColor: "#ecfdf5",
      popular: false,
      free: false,
      price: "$499",
      cta: "Get Quote",
      description: "High-volume AI agent execution for established companies.",
      badge: null,
      keyFeatures: [
        "10,000 Active Users",
        "100 Intents/Skills",
        "50 API Configs",
        "40 Chains",
        "30,000 AI Messages/mo",
        "15,000 Invocations/mo",
        "25 Apps",
        "99.9% SLA",
      ],
    },
    {
      key: "enterprise",
      type: "Enterprise",
      icon: "🏢",
      color: "#7c3aed",
      bgColor: "#f5f3ff",
      popular: false,
      free: false,
      price: "Custom",
      cta: "Contact Us",
      description: "Fully customizable for large enterprises.",
      badge: null,
      keyFeatures: [
        "Unlimited Users",
        "Unlimited Intents",
        "Unlimited APIs",
        "Unlimited Chains",
        "Unlimited AI Messages",
        "Unlimited Invocations",
        "Custom AI Training",
        "24/7 Priority Support",
      ],
    },
  ];

  return (
    <div className={styles.pricingPage}>
      {/* ===== HEADER ===== */}
      <div className={styles.headerSection}>
        <div className={styles.headerContent}>
          <h1>The AI Agent <span>Platform</span></h1>
          <p>Build any operation — support, sales, automation. API-first, infinitely customizable.</p>
        </div>

        {/* Value Props */}
        <div className={styles.valueProps}>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>🔌</span>
            <span>API-first. Connect anything.</span>
          </div>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>⚡</span>
            <span>No LLM token costs</span>
          </div>
          <div className={styles.valueProp}>
            <span className={styles.valueIcon}>🌍</span>
            <span>Global edge. Low latency.</span>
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
          Yearly <span className={styles.saveBadge}>Save 30%</span>
        </button>
      </div>

      {/* ===== PRICING CARDS ===== */}
      <div className={styles.pricingCards}>
        {displayPlans.map((plan) => {
          const isGrowth = plan.key === "growth";
          const isEnterprise = plan.key === "enterprise";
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
                <h3 className={styles.planName}>{plan.type}</h3>
                <div className={styles.planPrice}>
                  {plan.free ? (
                    <span className={styles.freePrice}>Free</span>
                  ) : plan.key === "enterprise" ? (
                    <span className={styles.customPrice}>Custom</span>
                  ) : (
                    <>
                      <span className={styles.priceAmount}>{plan.price}</span>
                      <span className={styles.pricePeriod}>/month</span>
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
                  window.location.href = "https://admin.sageion.com/pricing";
                }}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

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
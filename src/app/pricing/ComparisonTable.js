import React, { useState } from "react";
import styles from "./ComparisonTable.module.css";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import Modal from "./Modal";

const featureDescriptions = {
  // ===== CORE FEATURES =====
  "Monthly Active Users": "Total unique end-users who can interact with your AI agents per month.",
  "Agents": "Number of independent AI agents you can create and train with custom knowledge.",
  "Apps": "Number of separate applications you can create and manage under one tenant account.",
  "Team Members": "Number of admin and developer seats who can access the dashboard.",
  
  // ===== AI AGENT & INVOCATIONS =====
  "AI Messages / month": "Monthly limit for AI chat interactions. There are no hidden LLM token costs.",
  "Max Invocations": "Total number of times your AI agents can trigger an API or Chain per month.",
  "Knowledge Base per Agent": "Maximum amount of training data (text, docs, URLs) allowed per AI agent.",
  "AI Bot Type": "Level of AI sophistication, reasoning, and context window available for your agents.",
  "Intents/Skills": "Number of distinct conversational skills or intents your AI agent can recognize and handle.",
  "Custom Intent Configuration": "Ability to define custom intents, extract fields, and map them to APIs.",
  
  // ===== API & WORKFLOWS =====
  "API Configurations": "Number of REST endpoints or GraphQL APIs you can configure for your agents to call.",
  "API Chains (Workflows)": "Multi-step API workflows where the response from one API determines the next API call.",
  "Webhooks": "Receive real-time notifications and trigger external actions when agents execute.",
  
  // ===== VISUAL DESIGNER =====
  "Visual Response Designer": "No-code visual interface for designing deterministic UI cards and agent responses.",
  
  // ===== ANALYTICS & ADMIN =====
  "Analytics": "Insights and reporting on agent usage, intent detection, and API execution success.",
  "RBAC (Role-Based Access Control)": "Granular permission control for teams. Assign specific roles and scopes per app.",
  "Multi-Admin": "Enable multiple administrators with role-based access control and permission management.",
  
  // ===== BRANDING & SUPPORT =====
  "Remove Branding": "Option to remove 'Powered by Sageion' from your chat interface.",
  "Priority Support": "Get faster help from our support team.",
  "Dedicated Account Manager": "Single point of contact for support and strategy.",
  "24/7 Priority Support": "Round-the-clock premium support availability.",
  "SLA": "Service Level Agreement for uptime and reliability.",
  
  // ===== ENTERPRISE FEATURES =====
  "Custom API Rate Limits": "Tailored API rate limits for your specific needs.",
  "Multi-region Hosting": "Data hosting across multiple geographic regions (US, IN).",
  "Custom AI Training": "Train AI models specifically for your domain or proprietary data.",
  "Audit Logs": "Comprehensive logs for security and compliance.",
  "Quarterly Business Reviews": "Regular strategy sessions to optimize AI agent usage.",
};

const plans = [
  { name: "Launch 🚀" },
  { name: "Starter 🌟" },
  { name: "Growth 🌱", popular: true },
  { name: "Scale ⚡" },
  { name: "Enterprise 🏢" },
];

const groupedFeatures = {
  "Core Features": [
    {
      label: "Monthly Active Users",
      values: ["25", "500", "2,500", "10,000", "Custom"]
    },
    {
      label: "Agents",
      values: ["Up to 1", "Up to 5", "Up to 15", "Up to 50", "Unlimited"]
    },
    {
      label: "Apps",
      values: ["1 app", "3 apps", "10 apps", "25 apps", "Unlimited"]
    },
    {
      label: "Team Members",
      values: ["1 Admin + 1 Dev", "1 Admin + 5 Dev", "1 Admin + 10 Dev", "Unlimited Admins", "Unlimited Admins"]
    },
  ],
  
  "AI Agent Capabilities": [
    {
      label: "AI Messages / month",
      values: ["50", "1,250", "7,500", "30,000", "Unlimited"]
    },
    {
      label: "Max Invocations",
      values: ["100", "1,000", "5,000", "15,000", "Unlimited"]
    },
    {
      label: "Knowledge Base per Agent",
      values: ["5 MB", "50 MB", "250 MB", "1 GB", "Custom"]
    },
    {
      label: "AI Bot Type",
      values: ["Basic AI Bot", "Enhanced AI Bot", "Advanced AI", "Enterprise-grade AI", "Custom AI"]
    },
    {
      label: "Intents/Skills",
      values: ["3", "10", "30", "100", "Unlimited"]
    },
    {
      label: "Custom Intent Configuration",
      values: ["✅ Basic", "✅ Full", "✅ Full", "✅ Full", "✅ Full + Custom"]
    },
  ],
  
  "API & Workflows": [
    {
      label: "API Configurations",
      values: ["2", "5", "20", "50", "Unlimited"]
    },
    {
      label: "API Chains (Workflows)",
      values: ["2", "3", "15", "40", "Unlimited"]
    },
    {
      label: "Webhooks",
      values: ["1", "3", "10", "25", "Unlimited"]
    },
  ],
  
  "Visual Designer": [
    {
      label: "Visual Response Designer",
      values: ["✅ Basic", "✅ Full", "✅ Full + Advanced", "✅ Full + Advanced", "✅ Full + Enterprise"]
    },
  ],
  
  "Access Control & Analytics": [
    {
      label: "RBAC (Role-Based Access Control)",
      values: ["✅ Basic", "✅ Full", "✅ Full", "✅ Full", "✅ Full + Custom"]
    },
    {
      label: "Multi-Admin",
      values: ["✅", "✅", "✅", "✅", "✅"]
    },
    {
      label: "Analytics",
      values: ["Basic", "Pro", "Advanced", "Advanced", "Enterprise"]
    },
  ],
  
  "Branding & Support": [
    {
      label: "Remove Branding",
      values: ["❌", "✅", "✅", "✅", "✅"]
    },
    {
      label: "Priority Support",
      values: ["❌", "✅", "✅", "✅", "✅"]
    },
    {
      label: "Dedicated Account Manager",
      values: ["❌", "❌", "❌", "✅", "✅"]
    },
    {
      label: "24/7 Priority Support",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
    {
      label: "SLA",
      values: ["❌", "❌", "❌", "✅ (99.9%)", "✅ Custom"]
    },
  ],
  
  "Enterprise Features": [
    {
      label: "Custom API Rate Limits",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
    {
      label: "Multi-region Hosting",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
    {
      label: "Custom AI Training",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
    {
      label: "Audit Logs",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
    {
      label: "Quarterly Business Reviews",
      values: ["❌", "❌", "❌", "❌", "✅"]
    },
  ],
};

const ComparisonTable = () => {
  const [openSections, setOpenSections] = useState(() =>
    Object.keys(groupedFeatures).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {})
  );

  const [modalInfo, setModalInfo] = useState({
    isOpen: false,
    feature: "",
    details: "",
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const openModal = (featureLabel) => {
    setModalInfo({
      isOpen: true,
      feature: featureLabel,
      details:
        featureDescriptions[featureLabel] ||
        "No description available for this feature.",
    });
  };

  const closeModal = () => {
    setModalInfo({ isOpen: false, feature: "", details: "" });
  };

  const renderFeatureValue = (value) => {
    if (value === true) return <span className={styles.true}>✔</span>;
    if (value === false) return <span className={styles.false}>✘</span>;
    if (typeof value === "string" && value.includes("✅")) return <span className={styles.available}>{value}</span>;
    if (typeof value === "string" && value.includes("❌")) return <span className={styles.notAvailable}>{value}</span>;
    return value;
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.comparisonTitle}>Detailed Feature Comparison</h2>
      <p className={styles.comparisonSubtitle}>
        Compare all AI Agent capabilities across our plans to choose what's best for your business
      </p>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.featuresHeader}>Features</th>
              {plans.map((plan, idx) => (
                <th key={idx} className={plan.popular ? styles.popular : ""}>
                  <div className={styles.planHeader}>
                    {plan.name}
                    {plan.popular && (
                      <div className={styles.popularTag}>Most Popular</div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(groupedFeatures).map(([sectionName, features], idx) => (
              <React.Fragment key={idx}>
                <tr
                  className={styles.sectionHeader}
                  onClick={() => toggleSection(sectionName)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={openSections[sectionName]}
                  onKeyDown={(e) => e.key === "Enter" && toggleSection(sectionName)}
                >
                  <td colSpan={plans.length + 1}>
                    <div className={styles.sectionHeaderContent}>
                      <strong>{sectionName}</strong>
                      <span className={styles.icon}>
                        {openSections[sectionName] ? <FiChevronDown /> : <FiChevronRight />}
                      </span>
                    </div>
                  </td>
                </tr>

                {openSections[sectionName] &&
                  features.map((feature, i) => (
                    <tr key={i} className={styles.featureRow}>
                      <td className={styles.label}>
                        <div className={styles.labelWithIcon}>
                          {feature.label}
                          <button
                            className={styles.infoIcon}
                            onClick={() => openModal(feature.label)}
                            aria-label={`More info about ${feature.label}`}
                          >
                            ℹ️
                          </button>
                        </div>
                      </td>
                      {feature.values.map((value, j) => (
                        <td key={j} className={styles.featureValue}>
                          {renderFeatureValue(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.quickSummary}>
        <h3>📊 Quick Plan Summary</h3>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>🚀</span>
            <h4>Launch</h4>
            <p>Free forever • Perfect for testing AI Agents</p>
            <ul>
              <li>3 Intents/Skills</li>
              <li>2 API Configs + 2 Chains</li>
              <li>50 AI Messages/mo</li>
              <li>100 Max Invocations/mo</li>
              <li>✅ Basic Visual Designer</li>
              <li>✅ Basic RBAC + Multi-Admin</li>
              <li>1 App</li>
            </ul>
          </div>
          <div className={`${styles.summaryCard} ${styles.popularCard}`}>
            <span className={styles.summaryIcon}>🌱</span>
            <h4>Growth <span className={styles.popularTag}>Most Popular</span></h4>
            <p>₹14,999/mo • Best for growing teams</p>
            <ul>
              <li>30 Intents/Skills</li>
              <li>20 API Configs + 15 Chains</li>
              <li>7,500 AI Messages/mo</li>
              <li>5,000 Max Invocations/mo</li>
              <li>✅ Full + Advanced Visual Designer</li>
              <li>✅ Full RBAC + Multi-Admin</li>
              <li>10 Apps</li>
            </ul>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>⚡</span>
            <h4>Scale</h4>
            <p>₹39,999/mo • High-volume enterprise</p>
            <ul>
              <li>100 Intents/Skills</li>
              <li>50 API Configs + 40 Chains</li>
              <li>30,000 AI Messages/mo</li>
              <li>15,000 Max Invocations/mo</li>
              <li>✅ Full + Advanced Visual Designer</li>
              <li>✅ Full RBAC + Multi-Admin</li>
              <li>25 Apps</li>
            </ul>
          </div>
        </div>
      </div>

      {modalInfo.isOpen && (
        <Modal title={modalInfo.feature} onClose={closeModal}>
          <p>{modalInfo.details}</p>
        </Modal>
      )}
    </div>
  );
};

export default ComparisonTable;
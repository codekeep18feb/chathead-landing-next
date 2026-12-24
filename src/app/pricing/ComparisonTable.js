import React, { useState } from "react";
import styles from "./ComparisonTable.module.css";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import Modal from "./Modal";
import { isEnabled } from "@/app/config/features";
// Rows for hidden products (knowledge sources / QnA bot) stay in the data
// and reappear when their feature flag is turned on.
const isRowVisible = row => !row.flag || isEnabled(row.flag);

const featureDescriptions = {
  "Monthly Active Users": "Unique end-users who interact with your AI agents in a month. Allowances renew each month on your billing date.",
  "AI Messages / month": "User messages your AI agents understand and route to a skill. There are no hidden LLM token costs.",
  "Invocations / month": "Times your agents run an API config or a chain step, including chain test runs from the dashboard.",
  "Knowledge Base Storage": "Total storage for your agents' knowledge (text, docs, URLs) across your account. It is storage, so it does not reset each month.",
  "Apps": "Separate apps under one tenant — typically one per brand, outlet group or franchisee.",
  "API Configs, Chains & Skills": "Not capped on any plan (fair use). You pay for what your agents run, not for what you configure.",
  "Webhooks": "Webhook and manual-approval steps in chains. Not capped on any plan (fair use).",
  "Bulk Import (cURL & OpenAPI)": "Create many API configs at once from pasted cURLs or an OpenAPI / Swagger spec.",
  "Set Up Like Another App": "Start a new app from an existing one with a guided walk-through that copies its setup. Needs room for a second app, so not on Pilot.",
  "Run & Test": "Run any API config or chain from the dashboard and see the response and a per-step trace.",
  "Connectors": "Slack, Microsoft Teams, Google Sheets, Gmail, Calendar and Drive, WhatsApp, Telegram, Twilio and Stripe.",
  "Custom Intent Configuration": "Define custom intents, extract fields, and map them to APIs. The same on every plan.",
  "Visual Response Designer": "No-code designer for UI cards, forms and tables in agent responses, with reusable templates. The same on every plan.",
  "AI Bot Type": "Level of AI sophistication, reasoning, and context window available for your agents.",
  "Roles & Permissions": "Give each team member a role and the apps they may manage. The same permission system on every plan; plans differ in how many team members you can add.",
  "Team Members": "People besides the owner who can sign in to manage your apps (admins and developers).",
  "Top-up Packs": "₹1,500 a pack: 750 AI messages, 5,000 invocations, 125 monthly active users or 250 MB of knowledge base. Buy up to 10 packs at once; they are kept until used.",
  "Analytics": "Usage, skills and end users per app, for your whole account. The same on every plan.",
  "Run History": "Every run recorded with its app and user, and a per-step trace. Kept 7 days when it succeeds and 30 days when it fails.",
  "Choose Region": "Pick where each app runs: United States or India.",
  "Remove Branding": "Hide 'Powered by Sageion' in your chat widget, per app. If you move to Pilot, it shows again.",
  "Priority Support": "Get faster help from our support team.",
  "Dedicated Account Manager": "Single point of contact for support and strategy.",
  "Support Hours": "When our team answers. On Dedicated, urgent problems (your agents are down or failing for your users) are answered day and night, and everything else in office hours. Response times are in your contract.",
  "SLA": "Service Level Agreement for uptime and reliability.",
  "On-Prem Deployment": "Run Sageion on your own servers. Sold as a separate yearly licence, with a free 30-day evaluation: see On-prem licences below.",
  "Custom AI Training": "Train AI models specifically for your domain or proprietary data.",
  "Quarterly Business Reviews": "Regular strategy sessions to optimize AI agent usage.",
  "Copy an App for Each Client": "Make a ready copy of an app, with its knowledge, bot content and settings, for each new client or brand. Limited by your plan's app count.",
  "Your Own AI Provider & Keys": "Answer your guests with your own OpenAI, Anthropic, Gemini, Groq, Mistral or private model, on your own keys.",
  "Backup AI Model": "If your chosen model fails or is busy, a backup model answers instead, so guests are not left waiting.",
  "Compare Models Before Switching": "Ask several models the same questions on your own knowledge and compare answers, speed and cost.",
  "AI Usage Report": "Calls and tokens by job and model over the last 30 days.",
  "Abuse Protection": "Per-visitor and per-app limits stop scripts from using up your AI messages.",
};

const plans = [
  { name: "Pilot" },
  { name: "Runtime", popular: true },
  { name: "Dedicated" },
];

const groupedFeatures = {
  "Usage (metered monthly)": [
    { label: "Monthly Active Users", values: ["25", "5,000", "Sized to you"] },
    { label: "AI Messages / month", values: ["50", "7,500", "Sized to you"] },
    { label: "Invocations / month", values: ["100", "25,000", "Sized to you"] },
    { label: "Knowledge Base Storage", flag: "faqQna", values: ["5 MB", "250 MB", "Custom"] },
    { label: "Top-up Packs", values: ["❌", "✅ From ₹1,500", "✅ In your contract"] },
  ],
  "Build": [
    { label: "Apps", values: ["1 app", "25 apps", "Custom"] },
    { label: "API Configs, Chains & Skills", values: ["No cap*", "No cap*", "No cap*"] },
    { label: "Webhooks", values: ["No cap*", "No cap*", "No cap*"] },
    { label: "Bulk Import (cURL & OpenAPI)", values: ["✅", "✅", "✅"] },
    { label: "Set Up Like Another App", values: ["❌", "✅", "✅"] },
    { label: "Copy an App for Each Client", values: ["❌", "✅", "✅"] },
    { label: "Run & Test", values: ["✅", "✅", "✅"] },
    { label: "Connectors", values: ["✅ All", "✅ All", "✅ All"] },
    { label: "Custom Intent Configuration", values: ["✅", "✅", "✅"] },
    { label: "Visual Response Designer", values: ["✅", "✅", "✅"] },
    { label: "Choose Region", values: ["✅ US or India", "✅ US or India", "✅ US or India"] },
    { label: "AI Bot Type", flag: "faqQna", values: ["Basic AI Bot", "Advanced AI", "Custom AI"] },
  ],
  "AI Models": [
    { label: "Your Own AI Provider & Keys", values: ["❌", "✅", "✅"] },
    { label: "Backup AI Model", values: ["❌", "✅", "✅"] },
    { label: "Compare Models Before Switching", values: ["❌", "✅", "✅"] },
    { label: "AI Usage Report", values: ["❌", "✅", "✅"] },
    { label: "Abuse Protection", values: ["✅", "✅", "✅"] },
  ],
  "Team & Analytics": [
    { label: "Team Members", values: ["1", "10", "Up to 50"] },
    { label: "Roles & Permissions", values: ["Owner only", "✅", "✅"] },
    { label: "Analytics", values: ["✅", "✅", "✅"] },
    { label: "Run History", values: ["✅", "✅", "✅"] },
  ],
  "Branding & Support": [
    { label: "Remove Branding", values: ["❌", "✅", "✅"] },
    { label: "Priority Support", values: ["❌", "✅", "✅"] },
    { label: "Dedicated Account Manager", values: ["❌", "❌", "✅"] },
    { label: "Support Hours", values: ["Office hours", "Office hours", "24/7 for urgent problems"] },
    { label: "SLA", values: ["❌", "❌", "✅ Custom"] },
  ],
  "Contracts & On-Prem": [
    { label: "On-Prem Deployment", values: ["Separate licence", "Separate licence", "Separate licence"] },
    { label: "Custom AI Training", flag: "faqQna", values: ["❌", "❌", "✅"] },
    { label: "Quarterly Business Reviews", values: ["❌", "❌", "✅"] },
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
            {Object.entries(groupedFeatures)
              .map(([sectionName, rows]) => [sectionName, rows.filter(isRowVisible)])
              .filter(([, rows]) => rows.length > 0)
              .map(([sectionName, features], idx) => (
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

      <p className={styles.fairUseNote}>
        * Fair use: API configs, chains, skills and webhooks are not capped on any plan. Plans are metered on monthly active users, AI messages and invocations.
      </p>

      <div className={styles.quickSummary}>
        <h3>📊 Quick Plan Summary</h3>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>🧪</span>
            <h4>Pilot</h4>
            <p>Free forever • Try it on one app</p>
            <ul>
              <li>25 Monthly Active Users</li>
              <li>50 AI Messages / month</li>
              <li>100 Invocations / month</li>
              <li>1 App</li>
              <li>1 Team Member</li>
            </ul>
          </div>
          <div className={`${styles.summaryCard} ${styles.popularCard}`}>
            <span className={styles.summaryIcon}>⚡</span>
            <h4>Runtime <span className={styles.popularTag}>Most Popular</span></h4>
            <p>₹14,999 / month • ₹1,43,990 / year</p>
            <ul>
              <li>5,000 Monthly Active Users</li>
              <li>7,500 AI Messages / month</li>
              <li>25,000 Invocations / month</li>
              <li>25 Apps, Copy an App for Each Client</li>
              <li>Your Own AI Keys &amp; a Backup Model</li>
              <li>10 Team Members</li>
              <li>Top-up Packs from ₹1,500</li>
            </ul>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>🏢</span>
            <h4>Dedicated</h4>
            <p>Annual contract • Sized to you</p>
            <ul>
              <li>Sized to You: Apps, Users &amp; AI Messages Agreed in Your Contract</li>
              <li>Up to 50 Team Members</li>
              <li>Custom SLA</li>
              <li>24/7 Support for Urgent Problems</li>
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
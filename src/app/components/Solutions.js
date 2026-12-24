"use client";

import { useRouter } from "next/navigation";
import Icon from "./shared/Icon";
import styles from "./CommonDropdown.module.css";

// Each card links to a real page under /solutions (slugs from data/solutionList.js).
// These used to build URLs from the titles, which all led to 404s (LAND-42).
const USE_CASES = [
  {
    slug: "refunds-payment-approvals",
    subHeading: "Approvals",
    text: "Refunds, discounts, purchase orders, etc.: the agent gathers the details and waits for the right person.",
    icon: "✅",
  },
  {
    slug: "reservations-bookings",
    subHeading: "Bookings & Scheduling",
    text: "Check availability, hold a slot and confirm, across several of your APIs.",
    icon: "📅",
  },
  {
    slug: "inventory-supply-chain",
    subHeading: "Orders & Inventory",
    text: "Look up stock and raise orders as the signed-in user, with results as tables and forms.",
    icon: "📦",
  },
  {
    slug: "staff-shift-management",
    subHeading: "Staff & Scheduling",
    text: "Shift swaps and rosters in plain words, through your existing HR API.",
    icon: "👥",
  },
  {
    slug: "franchise-management",
    subHeading: "Many Locations or Brands",
    text: "One setup, many customers: each gets its own app and keys and only the setups it needs.",
    icon: "🏢",
  },
];

const COMPANY_TYPES = [
  {
    slug: "restaurant-os-crm",
    subHeading: "Vertical SaaS & CRM Platforms",
    text: "Offer AI agents inside your product as your own feature. Your users, sign-in and APIs stay yours.",
    icon: "fa-solid fa-server",
  },
  {
    slug: "startup-saas",
    subHeading: "Startup Vertical SaaS",
    text: "Ship a real agent in days. Start free, upgrade when your first customers roll it out.",
    icon: "fa-solid fa-rocket",
  },
  {
    slug: "agencies-integrators",
    subHeading: "Agencies & Integrators",
    text: "Build agents for several clients from one dashboard, and attach shared setups to each.",
    icon: "fa-solid fa-diagram-project",
  },
];

const Solutions = ({ onCloseModal, onCloseMenu }) => {
  const router = useRouter();

  const go = (slug) => {
    // Close both the modal and the mobile menu
    if (onCloseModal) onCloseModal();
    if (onCloseMenu) onCloseMenu();
    router.push(`/solutions/${slug}/`);
  };

  return (
    <div className={styles.platformContainer}>
      {/* Left Side - Image */}
      <div className={styles.imageSection}>
        <div className={styles.imageWrapper}>
          <img 
            src="/images/soultions.png" 
            alt="Solutions Illustration" 
            className={styles.platformImage}
          />
          <div className={styles.imageOverlay}>
            <h3>Agents for any vertical</h3>
            <p>Worked examples from hospitality</p>
          </div>
        </div>
      </div>

      {/* Right Side - Content */}
      <div className={styles.contentSection}>
        <div className={styles.platformSections}>
          
          {/* By Use Case Section */}
          <div className={styles.platformSection}>
            <h2 className={styles.sectionTitle}>What agents do</h2>
            <div className={styles.cardList}>
              {USE_CASES.map((item) => (
                <div
                  className={styles.card}
                  key={item.slug}
                  role="link"
                  tabIndex={0}
                  onClick={() => go(item.slug)}
                  onKeyDown={(e) => e.key === "Enter" && go(item.slug)}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.iconWrapper}>
                      <span style={{ fontSize: '20px' }}>{item.icon}</span>
                    </div>
                    <h3>{item.subHeading}</h3>
                  </div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* By Company Type Section */}
          <div className={styles.platformSection}>
            <h2 className={styles.sectionTitle}>Who is building?</h2>
            <div className={styles.cardList}>
              {COMPANY_TYPES.map((item) => (
                <div
                  className={styles.card}
                  key={item.slug}
                  role="link"
                  tabIndex={0}
                  onClick={() => go(item.slug)}
                  onKeyDown={(e) => e.key === "Enter" && go(item.slug)}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.iconWrapper}>
                      <Icon icon={item.icon} className={styles.cardIcon} />
                    </div>
                    <h3>{item.subHeading}</h3>
                  </div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;

"use client";

import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Column 1: Brand & Description */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>✨</span>
              <span className={styles.logoText}>Sageion</span>
            </Link>

            <p className={styles.description}>
              The CRM-Controlled Agent Runtime for vertical SaaS and CRMs.
              Turn your existing business APIs into customer-facing AI agents
              with intelligent workflows, dynamic UI, and long-running
              execution — without rebuilding your backend.
            </p>

            <Link href="/pricing" className={styles.ctaButton}>
              Start Building →
            </Link>
          </div>

          {/* Column 2: Platform */}
          <div className={styles.linkColumn}>
            <h2 className={styles.heading}>Platform</h2>

            <ul className={styles.linkList}>
              <li>
                <Link href="/ai-agent-configuration">
                  AI Agent Builder
                </Link>
              </li>

              <li>
                <Link href="/platform/connectors">
                  Connector Framework
                </Link>
              </li>

              <li>
                <Link href="/restaurant-operations">
                  Restaurant Operations
                </Link>
              </li>

              <li>
                <Link href="/hotel-operations">
                  Hotel Operations
                </Link>
              </li>

              <li>
                <Link href="/security">
                  Security & Compliance
                </Link>
              </li>

              <li>
                <Link href="/identity">
                  Identity & Access
                </Link>
              </li>

              <li>
                <Link href="/billing">
                  Usage & Data Custody
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className={styles.linkColumn}>
            <h2 className={styles.heading}>Solutions</h2>

            <ul className={styles.linkList}>
              <li>
                <Link href="/solutions/restaurant-os-crm">
                  Vertical SaaS & CRMs
                </Link>
              </li>

              <li>
                <Link href="/solutions/franchise-management">
                  Franchise Management
                </Link>
              </li>

              <li>
                <Link href="/solutions/pos-order-workflows">
                  POS & Order Workflows
                </Link>
              </li>

              <li>
                <Link href="/solutions/enterprise-chains">
                  Larger Platforms
                </Link>
              </li>

              <li>
                <Link href="/solutions/startup-saas">
                  Startup Vertical SaaS
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Developers */}
          <div className={styles.linkColumn}>
            <h2 className={styles.heading}>Developers</h2>

            <ul className={styles.linkList}>
              <li>
                <Link href="/documentation">
                  Documentation
                </Link>
              </li>

              <li>
                <Link href="/documentation/on-prem">
                  On-Prem Guide
                </Link>
              </li>

              <li>
                <Link href="/documentation">
                  API Reference
                </Link>
              </li>

              <li>
                <Link href="/documentation">
                  Authentication
                </Link>
              </li>

              <li>
                <Link href="/documentation">
                  Workflow Builder
                </Link>
              </li>

              <li>
                <Link href="/whats-new">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Learn / Resources */}
          <div className={styles.linkColumn}>
            <h2 className={styles.heading}>Learn</h2>

            <ul className={styles.linkList}>
              <li>
                <Link href="/compare">
                  Compare Sageion
                </Link>
              </li>

              <li>
                <Link href="/crm-controlled-agent-runtime">
                  What is a CRM-Controlled Agent Runtime?
                </Link>
              </li>

              <li>
                <Link href="/why-runtime">
                  Runtime vs Framework
                </Link>
              </li>

              <li>
                <Link href="/pricing">
                  Pricing
                </Link>
              </li>

              <li>
                <Link href="/deployment">
                  Cloud, On-Prem or a Mix
                </Link>
              </li>

              <li>
                <Link href="/whats-new">
                  What's New
                </Link>
              </li>

              <li>
                <Link href="/roadmap">
                  Roadmap
                </Link>
              </li>

              <li>
                <Link href="/contact_us">
                  Book a Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.copyright}>
            © {currentYear} Sageion — All rights reserved.
          </div>

          <nav className={styles.legalLinks} aria-label="Legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/dpa">Data processing</Link>
            <Link href="/subprocessors">Subprocessors</Link>
            <Link href="/ai-transparency">AI transparency</Link>
            <Link href="/shared-responsibility">Who secures what</Link>
            <Link href="/security">Security</Link>
          </nav>

          <div className={styles.trustSignals}>
            <span>🔒 Your Users & Auth Stay Yours</span>
            <span>⚡ Deterministic Business Execution</span>
            <span>🛡️ Guest Data Deleted on a Schedule</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

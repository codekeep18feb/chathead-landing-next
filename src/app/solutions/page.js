"use client";

import React from "react";
import Icon from "../components/shared/Icon";
import Link from "next/link";
import styles from "../platform/RootPages.module.css";
import DevEffort from "../components/shared/DevEffort";
import { solutionList, patterns } from "../data/solutionList";

function SolutionsRootPage() {
  return (
    <div className={styles.container}>
      {/* Hero / Intro */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 700, marginBottom: "12px" }}>
          The{" "}
          <Link href="/crm-controlled-agent-runtime/">CRM-Controlled Agent Runtime</Link>{" "}
          for Vertical SaaS
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", maxWidth: "680px", margin: "0 auto" }}>
          For companies that build software for one industry: CRMs, POS, property,
          clinics, logistics, field service, etc. If your product has APIs and
          signed-in users, its agents can act for those users, without rewriting
          your backend. We started with restaurants and hotels, so the worked
          examples below come from hospitality.
        </p>
      </div>

      {/* Patterns that hold in any vertical */}
      <div className={styles.section}>
        <h2 className={styles.heading}>What Agents Do in Any Vertical</h2>
        <div className={styles.cards}>
          {patterns.map((item) => (
            <div className={styles.card} key={item.title}>
              <div className={styles.icon_wrapper} aria-hidden="true">
                <span style={{ fontSize: "24px" }}>{item.icon}</span>
              </div>
              <h3 className={styles.subHeading}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <DevEffort page="solutions" />

      {/* Use Cases Section */}
      <div className={styles.section}>
        <h2 className={styles.heading}>Worked Examples: Hospitality</h2>
        <div className={styles.cards}>
          {solutionList.useCase.map((item, index) => (
            <Link href={`/solutions/${item.slug}`} key={index} className={styles.card}>
              <div className={styles.icon_wrapper}>
                {item.iconType === "svg" ? (
                  <img src={`/${item.icon}`} alt={item.subHeading} width={28} height={28} />
                ) : (
                  <Icon icon={item.icon} className={styles["card-icon"]} />
                )}
              </div>
              <h3 className={styles.subHeading}>{item.subHeading}</h3>
              <p className={styles.text}>{item.text}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Company Types Section */}
      <div className={styles.section} id="who-we-serve">
        <h2 className={styles.heading}>Who We Serve</h2>
        <div className={styles.cards}>
          {solutionList.company_type.map((item, index) => (
            <Link href={`/solutions/${item.slug}`} className={styles.card} key={index}>
              <div className={styles.icon_wrapper}>
                {item.iconType === "svg" ? (
                  <img src={`/${item.icon}`} alt={item.subHeading} width={28} height={28} />
                ) : (
                  <Icon icon={item.icon} className={styles["card-icon"]} />
                )}
              </div>
              <h3 className={styles.subHeading}>{item.subHeading}</h3>
              <p className={styles.text}>{item.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SolutionsRootPage;
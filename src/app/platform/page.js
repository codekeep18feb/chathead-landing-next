"use client";

import React from "react";
import Icon from "../components/shared/Icon";
import Link from "next/link";
import styles from "./RootPages.module.css";
import DevEffort from "../components/shared/DevEffort";
import { platformList } from "@/app/data/platformData";
import AdminFeatures from "@/app/components/HeroSection/AdminFeatures/AdminFeatures";
import { BuildFasterSection } from "@/app/components/HomeNewFeatures";

function PlatformRootPage() {
  return (
    <>
    <div className={styles.container}>
      {/* Hero / Intro */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 700, marginBottom: "12px" }}>
          The CRM-Controlled Agent Runtime
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", maxWidth: "640px", margin: "0 auto" }}>
          Your product decides what each agent may do, as which signed-in user,
          through which of your APIs. Sageion turns those APIs into AI agents that run
          multi-step operations and show generated forms and tables, for every
          customer you serve.
        </p>
      </div>

      <DevEffort page="platform" />
      </div>

      {/* Capabilities and architecture (moved here from the home page) */}
      <AdminFeatures />

      <BuildFasterSection />

      <div className={styles.container}>
      {/* Features Section */}
      <div className={styles.section}>
        <h2 className={styles.heading}>Platform Features</h2>
        <div className={styles.cards}>
          {platformList.features.map((feature, index) => (
            <Link
              key={index}
              href={feature.href}
              className={styles.card}
            >
             <div className={styles.icon_wrapper}>
               <Icon icon={feature.icon} className={styles["card-icon"]} />
             </div>
              <h3 className={styles.subHeading}>{feature.subHeading}</h3>
              <p className={styles.text}>{feature.text}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Integration Section */}
      <div className={styles.section}>
        <h2 className={styles.heading}>Agent & Servers</h2>
        <div className={styles.cards}>
          {platformList.integration.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={styles.card}
            >
              <div className={styles.icon_wrapper}>
              <Icon icon={item.icon} className={styles["card-icon"]} />
              </div>
              <h3 className={styles.subHeading}>{item.subHeading}</h3>
              <p className={styles.text}>{item.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

export default PlatformRootPage;
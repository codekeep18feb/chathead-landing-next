"use client";

import React from "react";
import styles from "./KeyFeaturesCardview.module.css";
import { FaStar } from "react-icons/fa";

// Shared data + sub-components
import { KEY_FEATURES } from "./keyFeaturesData";
import PaginatedFeatureList from "./PaginatedFeatureList";
import FeatureScreenshot from "./FeatureScreenshot";
import ProofSlot from "../../shared/ProofSlot";

const KeyFeaturesCardview = ({
  featurePages,
  setFeaturePages,
  imagePages,
  setImagePages,
  openVideoModal,
}) => {
  return (
    <div className={styles.cardFeaturesGrid}>
      {KEY_FEATURES.map((feature, index) => {
        const Icon = feature.icon;
        const isEven = index % 2 === 0;

        return (
          <div
            key={feature.id}
            className={`${styles.cardFeatureItem} ${
              isEven ? styles.cardFeatureEven : styles.cardFeatureOdd
            } ${feature.showImages === false || !feature.images?.length ? styles.noImages : ""}`}
          >
            {/* Card Number Badge */}
            <div className={styles.cardNumberBadge}>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            {/* Text Content */}
            <div className={styles.cardFeatureText}>
              <div className={styles.cardFeatureHeader}>
                <div
                  className={styles.cardFeatureIcon}
                  style={{
                    background: feature.iconBg,
                    color: feature.iconColor,
                  }}
                >
                  <Icon />
                </div>
                <div className={styles.cardFeatureTitle}>
                  <h3>{feature.title}</h3>
                  <p>{feature.subtitle}</p>
                </div>
              </div>

              {feature.description && (
                <div className={styles.cardFeatureDescription}>
                  <p>{feature.description}</p>
                </div>
              )}

              <div className={styles.cardFeatureBody}>
                <h4>
                  {/* <FaStar className={styles.sectionIcon} /> */}
                  How It Works
                </h4>
                <PaginatedFeatureList
                  featureId={feature.id}
                  items={feature.items}
                  benefit={feature.benefit}
                  featurePages={featurePages}
                  setFeaturePages={setFeaturePages}
                />
              </div>

              {/* Tags */}
              {feature.tags && (
                <div className={styles.cardFeatureTags}>
                  {feature.tags.map((tag, idx) => (
                    <span key={idx} className={styles.featureTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {feature.needs && <ProofSlot title="screenshot" needs={[feature.needs]} />}

            {/* Images */}
            {feature.showImages !== false && feature.images?.length > 0 && (
              <div className={styles.cardFeatureVisual}>
                <div className={styles.visualWrapper}>
                  <FeatureScreenshot
                    featureId={feature.id}
                    images={feature.images}
                    title={feature.title}
                    videoId={feature.videoId}
                    imagePages={imagePages}
                    setImagePages={setImagePages}
                    openVideoModal={openVideoModal}
                  />

                  {/* Gradient Overlay */}
                  <div className={styles.visualOverlay} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default KeyFeaturesCardview;
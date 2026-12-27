"use client";

import React, { useState } from "react";
import styles from "./AdminFeatures.module.css";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// Shared data + sub-components
import { KEY_FEATURES } from "./keyFeaturesData";
import PaginatedFeatureList from "./PaginatedFeatureList";
import FeatureScreenshot from "./FeatureScreenshot";
import ProofSlot from "../../shared/ProofSlot";

const KeyFeaturesSection = ({
  featurePages,
  setFeaturePages,
  imagePages,
  setImagePages,
  openVideoModal,
}) => {
  const [expandedFeature, setExpandedFeature] = useState(null);

  const toggleFeature = (id) => {
    setExpandedFeature((prev) => (prev === id ? null : id));
  };

  return (
    <section id="key-features" className={styles.featuresSection}>
      <div className={styles.sectionContainer}>
        <div className={styles.featuresGrid}>
          {KEY_FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isOpen = expandedFeature === feature.id;

            return (
              <div
                key={feature.id}
                className={`${styles.featureCard} ${
                  isOpen ? styles.featureExpanded : ""
                }`}
              >
                <div
                  className={styles.featureHeader}
                  onClick={() => toggleFeature(feature.id)}
                >
                  <div
                    className={styles.featureIcon}
                    style={{
                      background: feature.iconBg,
                      color: feature.iconColor,
                    }}
                  >
                    <Icon />
                  </div>

                  <div className={styles.featureTitle}>
                    <h3>{feature.title}</h3>
                    <p>{feature.subtitle}</p>
                  </div>

                  <div className={styles.featureToggle}>
                    {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </div>

                {isOpen && (
                  <div className={styles.featureContent}>
                    <div className={styles.featureDescription}>
                      <h4>How It Works</h4>

                      <PaginatedFeatureList
                        featureId={feature.id}
                        items={feature.items}
                        benefit={feature.benefit}
                        featurePages={featurePages}
                        setFeaturePages={setFeaturePages}
                      />
                    </div>

                    {feature.needs && <ProofSlot title="screenshot" needs={[feature.needs]} />}

                    {feature.showImages !== false &&
                      feature.images &&
                      feature.images.length > 0 && (
                        <FeatureScreenshot
                          featureId={feature.id}
                          images={feature.images}
                          title={feature.title}
                          videoId={feature.videoId}
                          imagePages={imagePages}
                          setImagePages={setImagePages}
                          openVideoModal={openVideoModal}
                        />
                      )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFeaturesSection;
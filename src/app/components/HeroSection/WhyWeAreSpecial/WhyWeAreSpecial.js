"use client";

import React, { useEffect, useRef } from "react";
import styles from "./WhyWeAreSpecial.module.css";
import { FaServer } from "react-icons/fa";

const WhyWeAreSpecial = () => {
  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(() => {}, {
      threshold: 0.15,
    });

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observerRef.current.observe(ref);
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <div className={styles.pageWrapper}>
      {/* PROBLEM SECTION */}
      <section
        id="problem"
        className={styles.problemSection}
        ref={(el) => (sectionRefs.current.problem = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>😓 The Reality</span>
            <h2 className={styles.sectionTitle}>
              Why Most Vertical SaaS AI Projects{" "}
              <span className={styles.gradientText}>Fail</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              You already have the data. Why is building an AI layer on top of it
              so hard?
            </p>
          </div>

          <div className={styles.problemGrid}>
            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>⏰</div>
              <h3>Months of Backend Dev</h3>
              <p>
                Building custom integrations, RAG pipelines, and new UIs takes
                months. By the time it launches, your clients' workflows have
                changed.
              </p>
              <div className={styles.problemStat}>
                <span className={styles.problemStatNegative}>
                  ❌ Average: 8 months
                </span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>👥</div>
              <h3>Forcing Humans to Chat</h3>
              <p>
                Traditional chatbots force managers to type everything. Real
                workflows are complex and require quick selections, not typing.
              </p>
              <div className={styles.problemStat}>
                <span className={styles.problemStatNegative}>
                  ❌ High user drop-off
                </span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>🔧</div>
              <h3>LLM Hallucinations</h3>
              <p>
                Letting an LLM generate prices or order statuses causes
                disasters. You need a single source of truth for business data.
              </p>
              <div className={styles.problemStat}>
                <span className={styles.problemStatNegative}>
                  ❌ High risk, high cost
                </span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <div className={styles.problemIcon}>🔄</div>
              <h3>30-Second Timeouts</h3>
              <p>
                If an inventory update or report generation takes 2 minutes,
                standard chatbots just fail. You need true async support.
              </p>
              <div className={styles.problemStat}>
                <span className={styles.problemStatNegative}>
                  ❌ Can't handle complex APIs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LLM TOLERANT ARCHITECTURE */}
      <section
        id="architecture"
        className={styles.architectureSection}
        ref={(el) => (sectionRefs.current.architecture = el)}
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>🏗️ Architecture</span>
            <h2 className={styles.sectionTitle}>
              Deterministic by{" "}
              <span className={styles.gradientText}>Design.</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              The model decides what the user wants. The runtime decides what
              happens next.
            </p>
          </div>

          <div className={styles.architectureLayers}>
            <div
              className={styles.architectureLayer}
              style={{ width: "100%" }}
            >
              <div className={styles.layerContent}>
                <div className={styles.layerHeader}>
                  <div
                    className={styles.layerIcon}
                    style={{ background: "#4BCF9E20", color: "#4BCF9E" }}
                  >
                    <FaServer />
                  </div>
                  <h3>LLM Tolerant Architecture</h3>
                </div>
                <p>
                  LLMs interpret customer intent. 
                  Your business APIs remain the source of truth, while SageIon executes the workflow and renders the response.
                </p>

                <div style={{ overflowX: "auto", marginTop: "20px" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          Concern
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          Deterministic
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            borderBottom: "2px solid #e2e8f0",
                          }}
                        >
                          LLM-Allowed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Intent classification
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          —
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          API URL / method / auth
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Response content
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          Template rendering
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#10b981",
                          }}
                        >
                          ✅
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          ❌
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: "12px" }}>Data storage</td>
                        <td style={{ padding: "12px", color: "#10b981" }}>
                          ✅ (off by default)
                        </td>
                        <td style={{ padding: "12px" }}>❌</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyWeAreSpecial;
"use client";

import React, { useEffect } from "react";
import styles from "./VideoModal.module.css";
import { FaPlayCircle } from "react-icons/fa";

/**
 * Shared video modal used by AdminFeatures + WhyWeAreSpecial.
 *
 * Props:
 *   video     — the catalog entry object, or null to close
 *   onClose   — () => void
 *
 * Uses its OWN CSS module (VideoModal.module.css) so both parents can
 * consume it regardless of which page-level stylesheet they import.
 */
const VideoModal = ({ video, onClose }) => {
  // Lock body scroll while open
  useEffect(() => {
    if (!video) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [video]);

  // Close on Escape
  useEffect(() => {
    if (!video) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
      >
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close video"
        >
          ✕
        </button>

        <div className={styles.body}>
          {video.videoUrl ? (
            <div className={styles.embedWrapper}>
              <iframe
                className={styles.embed}
                src={video.videoUrl}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className={styles.comingSoon}>
              <FaPlayCircle className={styles.comingSoonIcon} />
              <h3 className={styles.comingSoonTitle}>{video.title}</h3>
              <p className={styles.comingSoonText}>
                This demo is being recorded. Book a live walkthrough and we'll
                show you the full workflow in real time.
              </p>
              <a href="/contact_us" className={styles.comingSoonBtn}>
                Book a Live Demo →
              </a>
            </div>
          )}

          <div className={styles.info}>
            <h3>{video.title}</h3>
            <p>{video.description}</p>
            {video.duration && (
              <span className={styles.duration}>⏱ {video.duration}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
// The interactive frame of /documentation/: desktop sidebar (collapsible), mobile drawer, burger.
// The docs themselves are rendered on the server by page.js and arrive here as children.

"use client";

import React, { useState, useEffect } from "react";
import styles from "./docPageSty.module.css";
import Sidebar from "../components/documents/side_bar_content/Sidebar";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import { FaBars, FaTimes } from "react-icons/fa";

// versionType: which docs the sidebar lists (Sidebar.jsx): V2 or onprem.
const DocsShell = ({ children, versionType = "V2" }) => {
  const [selectedFilter, setSelectedFilter] = useState({
    app_type: null,
    version_type: versionType,
  });

  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobile && isMobileSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobile, isMobileSidebarOpen]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className={styles["document-container"]}>
      <div className={styles.doc_core_wrapper}>
        {/* Both layouts are always rendered; CSS media queries pick one. Choosing in JS after
            load made phones reflow the prerendered desktop layout (large layout shift). */}
        {/* ===== DESKTOP SIDEBAR ===== */}
        {(
          <div
            className={`${styles.doc_sidebar} ${
              isSidebarOpen ? styles.sidebar_open : styles.sidebar_closed
            }`}
          >
            <Sidebar
              isMobile={isMobile}
              selectedFilter={selectedFilter}
            />

            {(
              <button
                className={styles.sidebar_toggle_btn}
                onClick={toggleSidebar}
                aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
                title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
              >
                {isSidebarOpen ? (
                  <IoMdArrowRoundBack size={18} />
                ) : (
                  <IoMdArrowRoundForward size={18} />
                )}
              </button>
            )}
          </div>
        )}

        {/* ===== MOBILE SIDEBAR (DRAWER + OVERLAY) ===== */}
        {(
          <>
            <div
              className={`${styles.mobileOverlay} ${
                isMobileSidebarOpen ? styles.mobileOverlayVisible : ""
              }`}
              onClick={closeMobileSidebar}
            />

            <div
              className={`${styles.mobileSidebar} ${
                isMobileSidebarOpen ? styles.mobileSidebarOpen : ""
              }`}
            >
              <div className={styles.mobileSidebarContent}>
                <Sidebar
                  isMobile={isMobile}
                  selectedFilter={selectedFilter}
                  onLinkClick={closeMobileSidebar}
                />
              </div>
            </div>
          </>
        )}

        <div
          className={`${styles.rightWrap} ${
            !isSidebarOpen ? styles.rightWrap_full : ""
          }`}
        >
          {/* ===== MOBILE BURGER BUTTON ===== */}
          {(
            <button
              className={styles.mobileBurgerBtn}
              onClick={toggleMobileSidebar}
              aria-label={
                isMobileSidebarOpen ? "Close sidebar" : "Open sidebar"
              }
            >
              {isMobileSidebarOpen ? (
                <FaTimes size={20} />
              ) : (
                <FaBars size={20} />
              )}
            </button>
          )}

          <div
            className={`${styles["main-content"]} ${
              isSidebarOpen ? "" : styles["main-content-full"]
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsShell;

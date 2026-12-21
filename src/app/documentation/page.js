// /home/codewithreetu/Desktop/workspace/p__workspace/landingSide/chathead-landing-next/src/app/documentation/page.js

"use client";

import React, { useState, useEffect } from "react";
import "./test.css";
import styles from "./docPageSty.module.css";
import payload from "./payload/index.js";
import TopFilterComp from "../components/documents/TopFilterComp";
import Sidebar from "../components/documents/side_bar_content/Sidebar";
import ContentRenderer from "../components/documents/side_bar_content/rendering_tools";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import { FaBars, FaTimes } from "react-icons/fa";

const Document = () => {
  const [selectedFilter, setSelectedFilter] = useState({
    app_type: null,
    version_type: "V2",
  });

  const [selectedKey, setSelectedKey] = useState(Object.keys(payload)["V2"]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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

  const handleKeyClick = (key) => {
    setSelectedKey(key);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen((prevState) => !prevState);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  const renderContent = () => {
    if (!selectedFilter || !selectedFilter.version_type)
      return <div>Select a key from the left</div>;

    const content = payload[selectedFilter.version_type];
    return (
      <div className={styles["content-area"]}>
        {/* ⭐ Added groupSections={true} right here */}
        <ContentRenderer key={4444} content={content} groupSections={true} />
      </div>
    );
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
              selectedKey={selectedKey}
              isDropdownOpen={isDropdownOpen}
              toggleDropdown={toggleDropdown}
              payload={payload}
              handleKeyClick={handleKeyClick}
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
                  selectedKey={selectedKey}
                  isDropdownOpen={isDropdownOpen}
                  toggleDropdown={toggleDropdown}
                  payload={payload}
                  handleKeyClick={handleKeyClick}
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
            {selectedFilter ? (
              <>
                {renderContent()}
                <div className={styles.integration_successful}>
                  <p>
                    Congratulations! Your integration should now be successful!
                  </p>
                  <p>
                    Your users can now sign up and seamlessly chat with the
                    Admin Team, enabling two-way communication.
                  </p>
                  <p>
                    Please contact our Support Team if you encounter any issues.
                    Thank you!
                  </p>
                </div>
              </>
            ) : (
              <div className={styles.noFilterMessage}>
                Kindly select the right filters for you from top.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// No Suspense wrapper: it made the static HTML show a "Loading..." fallback first and swap the
// docs in afterwards, which pushed the footer down (layout shift).
export default Document;

// src/app/components/Navbar.js
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import styles from "./NavbarSty.module.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => {
      const isMobileView = window.innerWidth <= 990;
      setIsMobile(isMobileView);
      if (!isMobileView && menuOpen) {
        setMenuOpen(false);
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.width = "";
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    if (!menuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  };

  const closeMenu = () => {
    if (menuOpen) {
      setMenuOpen(false);
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  };

  const handleLogoClick = () => {
    closeMenu();
    router.push("/");
  };

  const handlePricingClick = () => {
    closeMenu();
    router.push("/pricing");
  };

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <div className={styles.logo} onClick={handleLogoClick}>
        <div className={styles.logoImg}>
          <img src={`${basePath}/logo/sageion-logo.svg`} alt="Sageion" />
        </div>
        <h2>
          <span className={styles.sageText}>Sage</span>
          <span className={styles.ionText}>ion</span>
        </h2>
      </div>

      {/* Desktop Trust Strip */}
      {!isMobile && (
        <div
          style={{
            fontSize: "11px",
            color: "#64748b",
            display: "flex",
            gap: "12px",
            marginLeft: "24px",
            borderLeft: "1px solid #e2e8f0",
            paddingLeft: "24px",
          }}
        >
          <span>⚙️ Runtime, not framework</span>
          <span>🔒 Zero-data default</span>
          <span>💰 No LLM token costs</span>
        </div>
      )}

      {/* Burger Icon */}
      <div
        className={`${styles["burger-icon"]} ${isMobile ? styles.visible : ""}`}
        onClick={toggleMenu}
      >
        {menuOpen ? <HiOutlineX size={28} /> : <HiOutlineMenuAlt3 size={28} />}
      </div>

      <div
        className={`${styles.nav_overlay} ${menuOpen ? styles.active : ""}`}
        onClick={toggleMenu}
      ></div>

      <ul
        className={`${styles["nav-links"]} ${menuOpen ? styles.active : ""}`}
        id="nav-links"
      >
        <div className={styles.navList}>
          <li className={styles.links} style={{ display: "flex" }}>
            <Link href="/why-runtime" onClick={closeMenu}>
              Why Runtime
            </Link>
          </li>

          <li className={styles.links} style={{ display: "flex" }}>
            <Link href="/documentation" onClick={closeMenu}>
              Developers
            </Link>
          </li>

          <li
            className={styles.links}
            onClick={handlePricingClick}
            style={{ display: "flex" }}
          >
            <Link href="/pricing">Pricing</Link>
          </li>
        </div>

        {/* Mobile Auth Buttons */}
        <div className={`${styles["mobile-auth-buttons"]}`}>
          <a href="https://admin.sageion.com/login">
            <button className={styles.login}>Log-in</button>
          </a>
          <a href="https://admin.sageion.com/signup">
            <button className={styles.signup}>Sign-up</button>
          </a>
        </div>
      </ul>

      {/* Desktop Auth Buttons */}
      <div
        className={`${styles["auth-buttons"]} ${isMobile ? styles.hidden : ""}`}
      >
        <a href="https://admin.sageion.com/login">
          <button className={styles.login}>Log-in</button>
        </a>
        <a href="https://admin.sageion.com/signup">
          <button className={styles.signup}>Sign-up</button>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
// src/app/components/documents/side_bar_content/rendering_interactive.js
//
// The parts of the doc renderer that need the browser (state, clicks, clipboard, scrolling).
// Everything else lives in rendering_tools.js and renders on the server. These components get
// their inner content as already-rendered React nodes (props or children), so the docs text is
// not rebuilt in the browser: only these small widgets run there.

"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import styles from "./renderingToolSty.module.css";
import { FaLink } from "react-icons/fa";
import { PlusMinus } from "./PlusMinus";
import { stripMarkers, applyMarkers } from "./markers";

export const SidebarLinkContext = createContext(null);

const openAndScroll = (selectorUid) => {
  const element = selectorUid && document.getElementById(selectorUid);
  if (!element) {
    if (selectorUid) console.warn(`Element with ID "${selectorUid}" not found`);
    return;
  }
  // A target inside a closed section has no position: open every enclosing section first.
  for (let d = element.closest("details"); d; d = d.parentElement?.closest("details")) {
    d.open = true;
  }
  // scrollIntoView also scrolls the docs' own scroll box (.rightWrap); scrolling only the
  // window could not reach sections further down. 100px margin keeps it clear of the navbar.
  element.style.scrollMarginTop = "100px";
  element.scrollIntoView({ behavior: "smooth", block: "start" });
};

// A plain #link that also opens the section it points to.
export const SectionLink = ({ to, className, children }) => (
  <a
    href={`#${to}`}
    className={className}
    onClick={(e) => {
      e.preventDefault();
      openAndScroll(to);
      window.history.replaceState(null, "", `#${to}`);
    }}
  >
    {children}
  </a>
);

// Someone arriving on a shared /documentation/#section link gets that section opened.
export const OpenLinkedSection = () => {
  useEffect(() => {
    if (window.location.hash) openAndScroll(decodeURIComponent(window.location.hash.slice(1)));
  }, []);
  return null;
};

// Open the section a link points to (sections are collapsible <details>), smooth-scroll to it,
// then let a parent react (SidebarLinkContext).
export const InternalLinkButton = ({ selectorUid }) => {
  const onLinkClick = useContext(SidebarLinkContext);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        openAndScroll(selectorUid);
        if (onLinkClick) onLinkClick();
      }}
      className={`${styles["content-link"]} ${styles.internal}`}
      title="Scroll to section"
      type="button"
    >
      <FaLink size={16} />
    </button>
  );
};

// options: [{ text, label (node), description (node) }]
export const CondRadioRender = ({ options }) => {
  const [selectedOption, setSelectedOption] = useState(options[0]?.text);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const selected = options.find((o) => o.text === selectedOption);

  return (
    <div className={styles.setup}>
      {isMobile ? (
        <div className={styles.dropdown}>
          <select
            value={selectedOption || ""}
            onChange={(e) => setSelectedOption(e.target.value)}
            className={styles["dropdown-select"]}
          >
            {options.map((option, index) => (
              <option key={index} value={option.text}>
                {option.text}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className={styles.tabs}>
          {options.map((option, index) => (
            <button
              key={index}
              className={`${styles["tab-button"]} ${
                selectedOption === option.text ? styles["active"] : ""
              }`}
              onClick={() => setSelectedOption(option.text)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      <div className={styles.description}>{selected?.description}</div>
    </div>
  );
};

// labels and panels: rendered nodes, one per tab. Only the active panel is in the page, as before.
export const Tabs = ({ labels, panels }) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className={styles["tabs-container"]}>
      <div className={styles["tab-buttons"]}>
        {labels.map((label, index) => (
          <button
            key={index}
            className={`${styles["tab-button"]} ${
              index === activeTab ? styles["active"] : ""
            }`}
            onClick={() => setActiveTab(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles["tab-content"]}>{panels[activeTab]}</div>
    </div>
  );
};

export const Tooltip = ({ tip, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && <div className="tooltip">{tip}</div>}
    </div>
  );
};

export const SideNav = ({ items }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={`side-nav ${isOpen ? "open" : "collapsed"}`}>
      <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "◀" : "▶"}
      </button>
      {isOpen && (
        <nav>
          {items.map((item) => (
            <a href={`#${item.id}`} key={item.id} className="nav-item">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
};

export const DocSearch = () => {
  const [query, setQuery] = useState("");
  return (
    <div className="doc-search">
      <input
        type="text"
        placeholder="Search documentation..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="search-button">🔍</button>
    </div>
  );
};

export const MermaidDiagram = ({ code }) => {
  useEffect(() => {
    window.mermaid?.initialize({ startOnLoad: true });
    window.mermaid?.init();
  }, [code]);
  return <div className="mermaid">{code}</div>;
};

export const Pagination = ({ currentPage, totalPages }) => {
  const [page, setPage] = useState(currentPage);
  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          className={`page-number ${i + 1 === page ? "active" : ""}`}
          onClick={() => setPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export const CodeWithCopy = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(stripMarkers(code)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={styles["code-with-copy"]}>
      <pre className={styles.script_code}>
        <code dangerouslySetInnerHTML={{ __html: applyMarkers(code) }} />
      </pre>
      <button onClick={copyToClipboard} className={styles["copy-button"]}>
        {copied ? "✓ Copied" : "📋 Copy"}
      </button>
    </div>
  );
};

// title: rendered node. children: rendered content, shown only while open (as before).
export const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.accordion}>
      <button
        className={`${styles.accordionHeader} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <PlusMinus open={isOpen} />
      </button>
      {isOpen && <div className={styles["accordion-content"]}>{children}</div>}
    </div>
  );
};

// One <li> of a ul/ol block. The server works out what it shows; this only toggles sub-items.
export const ListItem = ({
  text,
  stringHtml,
  code,
  link,
  isCollapsible,
  shouldShowDownIcon,
  initialExpanded,
  subContent,
}) => {
  const [expanded, setExpanded] = useState(initialExpanded);
  const toggles = isCollapsible || shouldShowDownIcon;

  const handleClick = (e) => {
    e.stopPropagation();
    if (toggles) setExpanded(!expanded);
  };

  return (
    <li
      style={{
        cursor: toggles ? "pointer" : "default",
        listStyleType: "none",
        position: "relative",
      }}
    >
      {isCollapsible && (
        <span
          onClick={handleClick}
          className={`${styles.collapseIcon} ${
            expanded ? styles.collapseIconExpanded : ""
          }`}
        >
          <PlusMinus open={expanded} />
        </span>
      )}

      <div>
        {stringHtml !== undefined ? (
          <span dangerouslySetInnerHTML={{ __html: stringHtml }} />
        ) : (
          <div>
            <div className={styles.contentHeaderWrap}>
              {text && (
                <div>
                  <span>{text}</span>
                </div>
              )}
              {toggles && (
                <span
                  onClick={handleClick}
                  className={`${styles.downIcon} ${
                    expanded ? styles.downIconExpanded : ""
                  }`}
                >
                  <PlusMinus open={expanded} />
                </span>
              )}
              {link}
            </div>
            {code && (
              <pre className={styles["script_code"]}>
                <code>{code}</code>
              </pre>
            )}
          </div>
        )}
      </div>

      {subContent && (
        <div
          style={{ display: expanded ? "block" : "none", margin: "5px" }}
          className={styles.liSubItems}
        >
          {subContent}
        </div>
      )}
    </li>
  );
};

// A tag_type "li" block (used by the sidebar). Starts collapsed.
export const ContentListItem = ({ text, link, code, subContent }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <li className={styles["content-list-item"]}>
      <div className={styles.sidebarLi}>
        {text}
        {subContent && (
          <span
            onClick={() => setIsExpanded(!isExpanded)}
            className={`${styles["expand-icon"]} ${
              isExpanded ? styles["expanded"] : styles["collapsed"]
            }`}
          >
            <PlusMinus open={isExpanded} />
          </span>
        )}
        {link}
      </div>

      {code && (
        <pre className="script_code">
          <code>{code}</code>
        </pre>
      )}

      {subContent && (
        <div
          className={styles.li_subLi}
          style={{ display: isExpanded ? "block" : "none" }}
        >
          {subContent}
        </div>
      )}
    </li>
  );
};

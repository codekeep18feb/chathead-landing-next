// src/app/components/documents/side_bar_content/rendering_tools.js

"use client";

import React, {
  useState,
  useEffect,
  Suspense,
  createContext,
  useContext,
} from "react";
import styles from "./renderingToolSty.module.css";
import { useSearchParams } from "next/navigation";
import YouTubeEmbed from "../../YouTubeVideo";
import { FaLink } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import "./style_globle.css";

// ============================================================
// MARKER HIGHLIGHTING HELPERS
// ============================================================
const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export const stripMarkers = (raw) => {
  if (raw == null) return "";
  return String(raw)
    .replace(/\[\[\[([\s\S]*?)\]\]\]/g, "$1")
    .replace(/\[\[(.+?)\]\]/g, "$1");
};

export const applyMarkers = (raw) => {
  if (raw == null) return "";

  const blocks = [];
  const withoutBlocks = String(raw).replace(
    /\[\[\[([\s\S]*?)\]\]\]/g,
    (_, inner) => {
      blocks.push(inner);
      return `\u0000BLOCK${blocks.length - 1}\u0000`;
    }
  );

  let out = escapeHtml(withoutBlocks).replace(
    /\[\[(.+?)\]\]/g,
    '<span class="ph">$1</span>'
  );

  out = out.replace(/\u0000BLOCK(\d+)\u0000/g, (_, idx) => {
    const inner = escapeHtml(blocks[Number(idx)]);
    return `<span class="ph-block">${inner}</span>`;
  });

  return out;
};

const MarkedText = ({ children }) => (
  <span dangerouslySetInnerHTML={{ __html: applyMarkers(children) }} />
);

export const SidebarLinkContext = createContext(null);

const supportedTags = [
  "h1", "h2", "h3", "h4", "p", "div", "img", "a", "blockquote",
  "ul", "li", "code", "ol", "table", "accordion", "breadcrumbs",
  "code_with_copy", "callout", "steps", "tabs", "tooltip", "pagination",
  "kbd", "text", "side_nav", "search", "mermaid_diagram", "api_table",
  "mesgTip", "strong",
];

// ============================================================
// COLLAPSIBLE SECTIONS (DROPDOWNS)
// ============================================================
const groupContentByH2 = (content) => {
  if (!content) return [];
  
  // 1. Flatten all wrapper divs so we can group by H2 tags
  let flatContent = [];
  const flatten = (items) => {
    items.forEach(item => {
      // If it's a div with no text/class and just holds children, flatten it
      const isWrapperDiv = item.tag_type === "div" && item.children && !item.text && !item.className;
      // If it's a div that starts with an H2, flatten it so the H2 is extracted
      const isSectionDiv = item.tag_type === "div" && item.children && item.children[0]?.tag_type === "h2";
      
      if (isWrapperDiv || isSectionDiv) {
        flatten(item.children);
      } else {
        flatContent.push(item);
      }
    });
  };
  flatten(content);

  // 2. Group content by H1/H2 tags
  const groups = [];
  let currentGroup = { title: "Introduction", items: [] };

  flatContent.forEach((item) => {
    const isHeading = item.tag_type === "h2" || item.tag_type === "h1";
    
    if (isHeading) {
      if (currentGroup.items.length > 0) groups.push(currentGroup);
      currentGroup = { title: stripMarkers(item.text), items: [item] };
    } else {
      currentGroup.items.push(item);
    }
  });

  if (currentGroup.items.length > 0) groups.push(currentGroup);
  return groups;
};

const CollapsibleSection = ({ title, children, defaultOpen = false }) => {
  return (
    <details open={defaultOpen} className={styles.collapsibleSection}>
      <summary className={styles.collapsibleSummary}>
        <span>{title}</span>
        <span className={styles.collapsibleIcon}>▼</span>
      </summary>
      <div className={styles.collapsibleContent}>
        {children}
      </div>
    </details>
  );
};

// ============================================================
// EXISTING COMPONENTS
// ============================================================
const renderTextWithElements = (text, linkParts) => {
  if (!linkParts || linkParts.length === 0) {
    return <span dangerouslySetInnerHTML={{ __html: applyMarkers(text) }} />;
  }

  const parts = [];
  let lastIndex = 0;

  linkParts.forEach((part, index) => {
    const startIndex = text.indexOf(part.text, lastIndex);

    if (startIndex > -1) {
      if (startIndex > lastIndex) {
        parts.push(
          <span
            key={`txt-${index}`}
            dangerouslySetInnerHTML={{
              __html: applyMarkers(text.substring(lastIndex, startIndex)),
            }}
          />
        );
      }

      parts.push(
        <a
          key={`link-${index}`}
          href={part.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {part.text}
        </a>
      );

      lastIndex = startIndex + part.text.length;
    }
  });

  if (lastIndex < text.length) {
    parts.push(
      <span
        key="txt-tail"
        dangerouslySetInnerHTML={{
          __html: applyMarkers(text.substring(lastIndex)),
        }}
      />
    );
  }

  return parts;
};

const CondRadioRender = ({ r_options }) => {
  const [selectedOption, setSelectedOption] = useState(r_options[0]?.text);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleOptionChange = (optionText) => {
    setSelectedOption(optionText);
  };

  const selectedDescription = r_options.find(
    (option) => option.text === selectedOption
  )?.description;

  return (
    <div className={styles.setup}>
      {isMobile ? (
        <div className={styles.dropdown}>
          <select
            value={selectedOption || ""}
            onChange={(e) => handleOptionChange(e.target.value)}
            className={styles["dropdown-select"]}
          >
            {r_options.map((option, index) => (
              <option key={index} value={option.text}>
                {option.text}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className={styles.tabs}>
          {r_options.map((option, index) => (
            <button
              key={index}
              className={`${styles["tab-button"]} ${
                selectedOption === option.text ? styles["active"] : ""
              }`}
              onClick={() => handleOptionChange(option.text)}
            >
              <MarkedText>{option.text}</MarkedText>
            </button>
          ))}
        </div>
      )}

      <div className={styles.description}>
        <ContentRenderer content={selectedDescription} />
      </div>
    </div>
  );
};

const Callout = ({ type = "info", title, children }) => {
  return (
    <div className={`${styles.callout} ${styles[`callout-${type}`]}`}>
      <div className={styles["callout-header"]}>
        {title && (
          // A label for the box, not a section heading: kept out of the page's heading outline.
          <p className={styles["callout-title"]}>
            <MarkedText>{title}</MarkedText>
          </p>
        )}
      </div>
      <div className={styles["callout-content"]}>{children}</div>
    </div>
  );
};

const MessageTip = ({ title, children }) => {
  return (
    <div className={styles.messageTipWrap}>
      <div className={styles.leftBorder}></div>
      <div className={styles["mesg-title"]}>
        {title && (
          <strong>
            <MarkedText>{title}</MarkedText>
          </strong>
        )}
        <div className={styles["mesg-content"]}>{children}</div>
      </div>
    </div>
  );
};

const Steps = ({ items }) => {
  return (
    <div className={styles.steps}>
      {items.map((step, index) => (
        <div key={index} className={styles.step}>
          <div className={styles["step-number"]}>{index + 1}</div>
          <div className={styles["step-content"]}>
            {step.title && (
              <h4 className={styles["step-title"]}>
                <MarkedText>{step.title}</MarkedText>
              </h4>
            )}
            <div className={styles["step-description"]}>
              <ContentRenderer content={step.content} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Tabs = ({ items }) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className={styles["tabs-container"]}>
      <div className={styles["tab-buttons"]}>
        {items.map((tab, index) => (
          <button
            key={index}
            className={`${styles["tab-button"]} ${
              index === activeTab ? styles["active"] : ""
            }`}
            onClick={() => setActiveTab(index)}
          >
            <MarkedText>{tab.label}</MarkedText>
          </button>
        ))}
      </div>
      <div className={styles["tab-content"]}>
        <ContentRenderer content={items[activeTab].content} />
      </div>
    </div>
  );
};

const Tooltip = ({ content, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <ContentRenderer content={[children]} />
      {isVisible && (
        <div className="tooltip">
          <ContentRenderer content={content} />
        </div>
      )}
    </div>
  );
};

const SideNav = ({ items }) => {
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

const DocSearch = () => {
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

const MermaidDiagram = ({ code }) => {
  useEffect(() => {
    window.mermaid?.initialize({ startOnLoad: true });
    window.mermaid?.init();
  }, [code]);
  return <div className="mermaid">{code}</div>;
};

const Pagination = ({ currentPage, totalPages }) => {
  const [page, setPage] = useState(currentPage);
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };
  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          className={`page-number ${i + 1 === page ? "active" : ""}`}
          onClick={() => handlePageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

const Kbd = ({ keys }) => {
  return (
    <span className="kbd-container">
      {keys.map((key, index) => (
        <React.Fragment key={key}>
          <kbd className="kbd-key">{key}</kbd>
          {index < keys.length - 1 && <span className="kbd-plus">+</span>}
        </React.Fragment>
      ))}
    </span>
  );
};

const CodeWithCopy = ({ code, language }) => {
  const [copied, setCopied] = useState(false);
  const plainCode = stripMarkers(code);
  const highlighted = applyMarkers(code);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(plainCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={styles["code-with-copy"]}>
      <pre className={styles.script_code}>
        <code dangerouslySetInnerHTML={{ __html: highlighted }} />
      </pre>
      <button onClick={copyToClipboard} className={styles["copy-button"]}>
        {copied ? "✓ Copied" : "📋 Copy"}
      </button>
    </div>
  );
};

const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.accordion}>
      <button
        className={`${styles.accordionHeader} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <MarkedText>{title}</MarkedText>
        <span className="accordion-icon">{isOpen ? "▼" : "▶"}</span>
      </button>
      {isOpen && <div className={styles["accordion-content"]}>{children}</div>}
    </div>
  );
};

const Table = ({ headers, rows }) => {
  return (
    <table className={styles.docTable}>
      <thead className={styles.docTableHead}>
        <tr className={styles.docTableHeadRow}>
          {headers.map((header, index) => (
            <th key={index} className={styles.docTableHeadCell}>
              <MarkedText>{header}</MarkedText>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={styles.docTableBody}>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} className={styles.docTableBodyRow}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className={styles.docTableBodyCell}>
                <MarkedText>{cell}</MarkedText>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const Breadcrumbs = ({ items }) => {
  return (
    <nav className="breadcrumbs">
      <ol>
        {items.map((item, index) => (
          <li key={index}>
            {item.href ? (
              <a href={item.href}>
                <MarkedText>{item.label}</MarkedText>
              </a>
            ) : (
              <span>
                <MarkedText>{item.label}</MarkedText>
              </span>
            )}
            {index < items.length - 1 && <span className="separator">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

const List = ({ items, listType, collapsable, fcNonCollapsable, depth = 0 }) => {
  return listType === "ol" ? (
    <ol className={`${styles["content-list"]} ${styles.ordered}`}>
      {items.map((item, index) => (
        <ListItem
          key={index}
          item={item}
          listType={listType}
          collapsable={collapsable}
          fcNonCollapsable={fcNonCollapsable}
          depth={depth}
        />
      ))}
    </ol>
  ) : (
    <ul className={styles["content-list"]}>
      {items.map((item, index) => (
        <ListItem
          key={index}
          item={item}
          listType={listType}
          collapsable={collapsable}
          fcNonCollapsable={fcNonCollapsable}
          depth={depth}
        />
      ))}
    </ul>
  );
};

const ListItem = ({ item, listType, collapsable, fcNonCollapsable, depth }) => {
  const onLinkClick = useContext(SidebarLinkContext);

  const [expanded, setExpanded] = useState(
    item.default_expanded !== undefined ? item.default_expanded : depth < 1
  );
  const hasSubItems = item.sub_items && item.sub_items.length > 0;
  const isCollapsible = collapsable && hasSubItems && depth >= 1;
  const childCollapsable = depth === 0 ? fcNonCollapsable : collapsable;
  const shouldShowDownIcon = hasSubItems && depth === 0;

  const handleScroll = (selector) => {
    if (!selector) return;
    const element = document.getElementById(selector);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      console.warn(`Element with ID "${selector}" not found`);
    }
    if (onLinkClick) onLinkClick();
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (isCollapsible || shouldShowDownIcon) {
      setExpanded(!expanded);
    }
  };

  const renderLink = () => {
    if (!item.link_configuration?.show) return null;
    const config = item.link_configuration;

    if (config.type === "internal") {
      return (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleScroll(config.selector_uid);
          }}
          className={`${styles["content-link"]} ${styles.internal}`}
          title="Scroll to section"
          type="button"
        >
          <FaLink size={16} />
        </button>
      );
    }

    return (
      <a
        href={config.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles["content-link"]} ${styles.external}`}
        title="Open in new tab"
      >
        🔗
      </a>
    );
  };

  return (
    <li
      style={{
        cursor: isCollapsible || shouldShowDownIcon ? "pointer" : "default",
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
          <IoIosArrowDown size={16} />
        </span>
      )}

      <div>
        {typeof item === "string" ? (
          <span dangerouslySetInnerHTML={{ __html: applyMarkers(item) }} />
        ) : (
          <div>
            <div className={styles.contentHeaderWrap}>
              {item.text && (
                <div>
                  <span>
                    {renderTextWithElements(item.text, item.link_parts)}
                  </span>
                </div>
              )}
              {(isCollapsible || shouldShowDownIcon) && (
                <span
                  onClick={handleClick}
                  className={`${styles.downIcon} ${
                    expanded ? styles.downIconExpanded : ""
                  }`}
                >
                  <IoIosArrowDown size={16} />
                </span>
              )}
              {renderLink()}
            </div>
            {item.code && (
              <pre className={styles["script_code"]}>
                <code>{item.code}</code>
              </pre>
            )}
          </div>
        )}
      </div>

      {hasSubItems && (
        <div
          style={{
            display: expanded ? "block" : "none",
            margin: "5px",
          }}
          className={styles.liSubItems}
        >
          {item.sub_items[0]?.tag_type === "li" ? (
            <ul className={styles["content-list"]}>
              <ContentRenderer content={item.sub_items} bare />
            </ul>
          ) : (
            <ContentRenderer content={item.sub_items} />
          )}
        </div>
      )}
    </li>
  );
};

const APIReferenceTable = ({ properties }) => (
  <table className="api-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Default</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      {properties.map((prop) => (
        <tr key={prop.name}>
          <td>
            <code>
              <MarkedText>{prop.name}</MarkedText>
            </code>
          </td>
          <td>
            <em>
              <MarkedText>{prop.type}</MarkedText>
            </em>
          </td>
          <td>
            <MarkedText>{prop.default || "-"}</MarkedText>
          </td>
          <td>
            <MarkedText>{prop.description}</MarkedText>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ContentListItem = ({ item, index, renderLink }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasSubItems = item.sub_items && item.sub_items.length > 0;

  return (
    <li key={index} className={styles["content-list-item"]}>
      <div className={styles.sidebarLi}>
        {item.text && <MarkedText>{item.text}</MarkedText>}

        {hasSubItems && (
          <span
            onClick={() => setIsExpanded(!isExpanded)}
            className={`${styles["expand-icon"]} ${
              isExpanded ? styles["expanded"] : styles["collapsed"]
            }`}
          >
            <IoIosArrowDown size={16} />
          </span>
        )}
        {item.link_configuration && renderLink(item)}
      </div>

      {item.code && (
        <pre className="script_code">
          <code>{item.code}</code>
        </pre>
      )}

      {hasSubItems && (
        <div
          className={styles.li_subLi}
          style={{ display: isExpanded ? "block" : "none" }}
        >
          {item.sub_items[0]?.tag_type === "li" ? (
            <ul className={styles["content-list"]}>
              <ContentRenderer content={item.sub_items} bare />
            </ul>
          ) : (
            <ContentRenderer content={item.sub_items} />
          )}
        </div>
      )}
    </li>
  );
};

// ============================================================
// CONTENT RENDERER
// ============================================================
// `bare` drops the wrapping <div>, for use directly inside a <ul>/<ol> where only <li> may appear.
const ContentRenderer = ({ content, groupSections = false, bare = false }) => {
  const onLinkClick = useContext(SidebarLinkContext);

  if (!content) return null;

  // ⭐ Handles the dropdown grouping for the main page sections
  if (groupSections) {
    const groups = groupContentByH2(content);
    return (
      <div className={`${styles.contents} ${styles.sidebarContentclass}`}>
        {groups.map((group, index) => {
          // Keep the very first header (Page Title) as a normal heading, not a dropdown
          if (index === 0) {
            return (
              <div key={index} style={{ marginBottom: "2rem" }}>
                <ContentRenderer content={group.items} />
              </div>
            );
          }

          // Render every subsequent H2 as a collapsible dropdown
          return (
            <CollapsibleSection
              key={index}
              title={group.title}
              defaultOpen={group.title === "Prerequisite"} // Auto-open the first actionable section
            >
              <ContentRenderer content={group.items} />
            </CollapsibleSection>
          );
        })}
      </div>
    );
  }

  const renderLink = (item) => {
    if (!item.link_configuration?.show) return null;
    const config = item.link_configuration;

    if (config.type === "internal") {
      return (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const element = document.getElementById(config.selector_uid);
            if (element) {
              const yOffset = -100;
              const y =
                element.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            } else {
              console.warn(`Element with ID "${config.selector_uid}" not found`);
            }
            if (onLinkClick) onLinkClick();
          }}
          className={`${styles["content-link"]} ${styles.internal}`}
          title="Scroll to section"
          type="button"
        >
          <FaLink size={16} />
        </button>
      );
    }

    return (
      <a
        href={config.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles["content-link"]} ${styles.external}`}
        title="Open in new tab"
      >
        🔗
      </a>
    );
  };

  const rendered = (
    <>
      {content?.map((item, index) => {
        const Tag = supportedTags.includes(item.tag_type)
          ? item.tag_type
          : "div";

        switch (item.tag_type) {
          case "img":
            return (
              <div className={styles["content-list-img"]} key={index}>
                <img src={item.src} alt={item.alt || ""} />
              </div>
            );

          case "video":
            return (
              <div key={index}>
                <div className={styles.videos_wrapper}>
                  <YouTubeEmbed src={item.src} desc={item.desc} />
                </div>
              </div>
            );

          case "h2":
            return item.hasOwnProperty("selector_uid") ? (
              <h2
                key={index}
                className={styles["content-heading"]}
                id={item.selector_uid}
              >
                <MarkedText>{item.text}</MarkedText>
              </h2>
            ) : (
              <h2 key={index} className={styles["content-heading"]}>
                <MarkedText>{item.text}</MarkedText>
              </h2>
            );

          // `level` (optional) sets the HTML heading level while keeping this tag's look and its
          // place in the section grouping, so the outline never skips a level (h1 -> h3).
          case "h3": {
            const H3 = item.level ? `h${item.level}` : "h3";
            return (
              <H3
                key={index}
                className={styles.second_subheading}
                id={item.selector_uid}
                data-look={item.level ? "h3" : undefined}
              >
                <MarkedText>{item.text}</MarkedText>
              </H3>
            );
          }

          case "h4": {
            const H4 = item.level ? `h${item.level}` : "h4";
            return (
              <H4
                key={index}
                className={styles["content-inner-heading"]}
                id={item.selector_uid}
                data-look={item.level ? "h4" : undefined}
              >
                <MarkedText>{item.text}</MarkedText>
              </H4>
            );
          }

          case "side_nav":
            return <SideNav key={index} items={item.items} />;

          case "search":
            return <DocSearch key={index} />;

          case "mermaid_diagram":
            return <MermaidDiagram key={index} code={item.code} />;

          case "api_table":
            return <APIReferenceTable key={index} properties={item.properties} />;

          case "feature_options":
            return <CondRadioRender r_options={item.options} key={index} />;

          case "callout":
            return (
              <Callout key={index} type={item.type} title={item.title}>
                <ContentRenderer content={item.children} />
              </Callout>
            );

          case "mesgTip":
            return (
              <MessageTip key={index} title={item.title}>
                <ContentRenderer content={item.children} />
              </MessageTip>
            );

          case "steps":
            return <Steps key={index} items={item.items} />;

          case "tabs":
            return <Tabs key={index} items={item.items} />;

          case "tooltip":
            return (
              <Tooltip key={index} content={item.content}>
                <ContentRenderer content={item.children} />
              </Tooltip>
            );

          case "pagination":
            return (
              <Pagination
                key={index}
                currentPage={item.currentPage}
                totalPages={item.totalPages}
              />
            );

          case "kbd":
            return <Kbd key={index} keys={item.keys} />;

          case "text":
            return <MarkedText key={index}>{item.text}</MarkedText>;

          case "p":
            return (
              <div key={index} className={styles["content-paragraph"]}>
                {item.text &&
                  renderTextWithElements(item.text, item.link_parts)}
                {item.children && (
                  <div className="p-children">
                    <ContentRenderer content={item.children} />
                  </div>
                )}
              </div>
            );

          case "a":
            return (
              <button className={styles["view-full-implementation"]} key={index}>
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles["content-link"]}
                >
                  {item.text}
                </a>
              </button>
            );

          case "ul":
          case "ol":
            return (
              <List
                key={index}
                items={item.items}
                listType={item.tag_type}
                collapsable={item.property?.collapse?.collapsable}
                fcNonCollapsable={item.property?.collapse?.fc_non_collapsable}
              />
            );

          case "blockquote":
            return (
              <blockquote key={index} className="content-blockquote">
                <MarkedText>{item.text}</MarkedText>
              </blockquote>
            );

          case "table":
            return <Table key={index} headers={item.headers} rows={item.rows} />;

          case "accordion":
            return (
              <Accordion key={index} title={item.title}>
                <ContentRenderer content={item.children} />
              </Accordion>
            );

          case "breadcrumbs":
            return <Breadcrumbs key={index} items={item.items} />;

          case "code_with_copy":
            return (
              <CodeWithCopy
                key={index}
                code={item.code}
                language={item.language}
              />
            );

          case "code":
            return item.show_copy ? (
              <CodeWithCopy
                key={index}
                code={item.text}
                language={item.language}
              />
            ) : (
              <pre key={index} className={styles["content-code"]}>
                <code>{item.text}</code>
              </pre>
            );

          case "li":
            return (
              <ContentListItem
                key={index}
                item={item}
                index={index}
                renderLink={renderLink}
              />
            );

          case "div":
            return (
              <div
                key={index}
                className={item.className || styles["content-div"]}
              >
                {item.text && <MarkedText>{item.text}</MarkedText>}

                {item.children && <ContentRenderer content={item.children} />}

                {item.extra_text && (
                  <div>
                    <MarkedText>{item.extra_text}</MarkedText>
                  </div>
                )}

                {item.code && (
                  <pre className={styles.script_code}>
                    <code>{item.code}</code>
                  </pre>
                )}
              </div>
            );

          default:
            return (
              <Tag
                key={index}
                className={`content-${item.tag_type}`}
                dangerouslySetInnerHTML={{ __html: applyMarkers(item.text) }}
              />
            );
        }
      })}
    </>
  );
  if (bare) return rendered;
  return <div className={`${styles.contents} ${styles.sidebarContentclass}`}>{rendered}</div>;
};

export default ContentRenderer;
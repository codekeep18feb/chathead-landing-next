// src/app/components/documents/side_bar_content/rendering_tools.js
//
// Renders doc content (the JSON in documentation/payload and the sidebar items) to React.
// No React state here, so the docs page renders this on the server and ships it as HTML.
// The few interactive pieces (copy buttons, accordions, tabs, list toggles, scroll links) are in
// rendering_interactive.js; they receive their inner content already rendered from here.

import React from "react";
import Link from "next/link";
import styles from "./renderingToolSty.module.css";
import YouTubeEmbed from "../../YouTubeVideo";
import "./style_globle.css";
import { applyMarkers, stripMarkers, MarkedText } from "./markers";
import { PlusMinus } from "./PlusMinus";
import {
  InternalLinkButton,
  SectionLink,
  OpenLinkedSection,
  CondRadioRender,
  Tabs,
  Tooltip,
  SideNav,
  DocSearch,
  MermaidDiagram,
  Pagination,
  CodeWithCopy,
  Accordion,
  ListItem,
  ContentListItem,
} from "./rendering_interactive";

export { stripMarkers, applyMarkers } from "./markers";
export { SidebarLinkContext } from "./rendering_interactive";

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

const CollapsibleSection = ({ heading, children, defaultOpen = false }) => {
  return (
    // The browser opens the section of a #link before React starts; that difference is expected.
    <details open={defaultOpen} suppressHydrationWarning className={styles.collapsibleSection}>
      <summary className={styles.collapsibleSummary}>
        <div>
          <h2 className={styles.collapsibleTitle} id={heading.selector_uid}>
            {stripMarkers(heading.text)}
          </h2>
          {heading.summary && <p className={styles.collapsibleLead}>{heading.summary}</p>}
        </div>
        <PlusMinus />
      </summary>
      <div className={styles.collapsibleContent}>
        {children}
      </div>
    </details>
  );
};

// Which docs you are reading: Sageion Cloud or your own server. Two real links, one page each.
const HostingSwitch = ({ items, current }) => (
  <nav className={styles.hostingSwitch} aria-label="Where Sageion runs">
    {items.map((item) => (
      <Link
        key={item.key}
        href={item.href}
        className={styles.hostingOption}
        aria-current={item.key === current ? "page" : undefined}
      >
        <span className={styles.hostingTitle}>{item.title}</span>
        <span className={styles.hostingText}>{item.text}</span>
      </Link>
    ))}
  </nav>
);

// What nobody may skip, big and in the warning colour: the steps without which the rest of the page can't work (LAND-120).
const FirstSteps = ({ id, title, text, items, skip, skipLink }) => (
  <section className={styles.firstSteps} id={id} aria-label={title}>
    <p className={styles.firstTitle}>{title}</p>
    <p className={styles.firstText}>{text}</p>
    <ol>
      {items.map((step, i) => (
        <li key={step.title}>
          <span className={styles.firstNumber} aria-hidden="true">{i + 1}</span>
          <div>
            <strong>{step.title}</strong>
            <span>{step.text}</span>
            {step.button && (
              <a className={styles.firstButton} href={step.button.href} target="_blank" rel="noreferrer">
                {step.button.text} →
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
    <p className={styles.firstSkip}>
      {skip} {skipLink && <a href={skipLink.href}>{skipLink.text}</a>}
    </p>
  </section>
);

// The page's opening: where to start, by reader.
const StartCards = ({ items }) => (
  <div className={styles.startCards}>
    {items.map((card) => (
      <SectionLink key={card.to} to={card.to} className={styles.startCard}>
        <span className={styles.startFor}>{card.audience}</span>
        <span className={styles.startTitle}>{card.title}</span>
        <span className={styles.startText}>{card.text}</span>
        <span className={styles.startGo}>{card.action} →</span>
      </SectionLink>
    ))}
  </div>
);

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
          // Our own pages open in this tab; other sites in a new one.
          {...(part.link.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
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
              <h3 className={styles["step-title"]}>
                <MarkedText>{step.title}</MarkedText>
              </h3>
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

// A left-to-right path of parts. `yours: true` marks the customer's own systems.
const Flow = ({ items, label }) => (
  <div className={styles.flowWrap}>
    <ol className={styles.flow} aria-label={label}>
      {items.map((part) => (
        <li key={part.label} className={`${styles.flowPart} ${part.yours ? styles.flowYours : ""}`}>
          {part.label}
        </li>
      ))}
    </ol>
    <p className={styles.flowLegend}>
      <span className={styles.flowYours}>Yours</span> <span>Sageion</span>
    </p>
  </div>
);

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


// ul / ol blocks. Each <li> is a small client component that only toggles its sub-items; the
// text, links and sub-items are rendered here on the server.
const renderLink = (config) => {
  if (!config?.show) return null;
  if (config.type === "internal") {
    return <InternalLinkButton selectorUid={config.selector_uid} />;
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

const renderSubItems = (subItems) =>
  subItems[0]?.tag_type === "li" ? (
    <ul className={styles["content-list"]}>
      <ContentRenderer content={subItems} bare />
    </ul>
  ) : (
    <ContentRenderer content={subItems} />
  );

const List = ({ items, listType, collapsable, fcNonCollapsable, depth = 0 }) => {
  const ListTag = listType === "ol" ? "ol" : "ul";
  const className =
    listType === "ol"
      ? `${styles["content-list"]} ${styles.ordered}`
      : styles["content-list"];

  return (
    <ListTag className={className}>
      {items.map((item, index) => {
        if (typeof item === "string") {
          return <ListItem key={index} stringHtml={applyMarkers(item)} initialExpanded={depth < 1} />;
        }
        const hasSubItems = item.sub_items && item.sub_items.length > 0;
        return (
          <ListItem
            key={index}
            text={item.text ? renderTextWithElements(item.text, item.link_parts) : null}
            code={item.code}
            link={renderLink(item.link_configuration)}
            isCollapsible={Boolean(collapsable && hasSubItems && depth >= 1)}
            shouldShowDownIcon={Boolean(hasSubItems && depth === 0)}
            initialExpanded={
              item.default_expanded !== undefined ? item.default_expanded : depth < 1
            }
            subContent={hasSubItems ? renderSubItems(item.sub_items) : null}
          />
        );
      })}
    </ListTag>
  );
};

// ============================================================
// CONTENT RENDERER
// ============================================================
// `bare` drops the wrapping <div>, for use directly inside a <ul>/<ol> where only <li> may appear.
const ContentRenderer = ({ content, groupSections = false, bare = false }) => {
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
                <OpenLinkedSection />
                <ContentRenderer content={group.items} />
              </div>
            );
          }

          // Render every subsequent H2 as a collapsible dropdown
          return (
            <CollapsibleSection
              key={index}
              heading={group.items[0]}
              defaultOpen={index === 1} // The first section starts open
            >
              <ContentRenderer content={group.items.slice(1)} />
            </CollapsibleSection>
          );
        })}
      </div>
    );
  }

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
            return (
              <CondRadioRender
                key={index}
                options={(item.options || []).map((o) => ({
                  text: o.text,
                  label: <MarkedText>{o.text}</MarkedText>,
                  description: <ContentRenderer content={o.description} />,
                }))}
              />
            );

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

          case "hosting_switch":
            return <HostingSwitch key={index} items={item.items} current={item.current} />;

          case "first_steps":
            return (
              <FirstSteps
                key={index}
                id={item.selector_uid}
                title={item.title}
                text={item.text}
                items={item.items}
                skip={item.skip}
                skipLink={item.skipLink}
              />
            );

          case "start_cards":
            return <StartCards key={index} items={item.items} />;

          case "flow":
            return <Flow key={index} items={item.items} label={item.label} />;

          case "steps":
            return <Steps key={index} items={item.items} />;

          case "tabs":
            return (
              <Tabs
                key={index}
                labels={item.items.map((tab, i) => (
                  <MarkedText key={i}>{tab.label}</MarkedText>
                ))}
                panels={item.items.map((tab, i) => (
                  <ContentRenderer key={i} content={tab.content} />
                ))}
              />
            );

          case "tooltip":
            return (
              <Tooltip key={index} tip={<ContentRenderer content={item.content} />}>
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
              <Accordion key={index} title={<MarkedText>{item.title}</MarkedText>}>
                <ContentRenderer content={item.children} />
              </Accordion>
            );

          case "breadcrumbs":
            return <Breadcrumbs key={index} items={item.items} />;

          case "code_with_copy":
            return (
              <CodeWithCopy key={index} code={item.code} />
            );

          case "code":
            return item.show_copy ? (
              <CodeWithCopy key={index} code={item.text} />
            ) : (
              <pre key={index} className={styles["content-code"]}>
                <code>{item.text}</code>
              </pre>
            );

          case "li":
            return (
              <ContentListItem
                key={index}
                text={item.text ? <MarkedText>{item.text}</MarkedText> : null}
                link={item.link_configuration ? renderLink(item.link_configuration) : null}
                code={item.code}
                subContent={
                  item.sub_items && item.sub_items.length > 0
                    ? renderSubItems(item.sub_items)
                    : null
                }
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
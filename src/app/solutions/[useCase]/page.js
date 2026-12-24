// src/app/solutions/[useCase]/page.js
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { solutionList } from "../../data/solutionList";
import { solutionDetails } from "../../data/solutionDetails";
import SlideRow from "../../components/shared/SlideRow";
import styles from "./SolutionDetail.module.css";

// Only the paths generateStaticParams lists exist; anything else is a 404 (static export).
export const dynamicParams = false;

export function generateStaticParams() {
  const allItems = [...solutionList.useCase, ...solutionList.company_type];
  return allItems.map((item) => ({
    useCase: item.slug,
  }));
}

const isIn = (list, slug) => list.some((item) => item.slug === slug);

export function generateMetadata({ params }) {
  const { useCase } = params;
  const allItems = [...solutionList.useCase, ...solutionList.company_type];
  const pageData = allItems.find((item) => item.slug === useCase);

  if (!pageData) return { title: "Not Found | Sageion" };

  return {
    title: `${solutionDetails[useCase].seoTitle} | Sageion`,
    description: solutionDetails[useCase].metaDescription,
  };
}

export default function SolutionDetailPage({ params }) {
  const { useCase } = params;

  const allItems = [...solutionList.useCase, ...solutionList.company_type];
  const pageData = allItems.find((item) => item.slug === useCase);

  if (!pageData) {
    notFound();
  }

  const details = solutionDetails[useCase];
  const related = (isIn(solutionList.useCase, useCase) ? solutionList.useCase : solutionList.company_type)
    .filter((item) => item.slug !== useCase);
  const url = `https://sageion.com/solutions/${useCase}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Solutions", item: "https://sageion.com/solutions/" },
          { "@type": "ListItem", position: 2, name: pageData.subHeading, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: details.faq.map(([q, a]) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  // Determine the "back" link based on which list the item came from
  const isCompanyType = solutionList.company_type.some(
    (item) => item.slug === useCase
  );
  const backHref = isCompanyType ? "/solutions#who-we-serve" : "/solutions";
  const backLabel = isCompanyType
    ? "Back to Who We Serve"
    : "Back to All Solutions";

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* ============== HERO ============== */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Link href={backHref} className={styles.backLink}>
            ← {backLabel}
          </Link>

          <div className={styles.heroIcon}>
            {pageData.iconType === "svg" ? (
              <img
                src={`/${pageData.icon}`}
                alt={pageData.subHeading}
                width={56}
                height={56}
              />
            ) : (
              <span className={styles.heroEmoji}>{pageData.icon}</span>
            )}
          </div>

          <h1 className={styles.heroTitle}>{pageData.subHeading}</h1>
          <p className={styles.heroLead}>{pageData.text}</p>
        </div>
      </section>

      {/* ============== THE PROBLEM ============== */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>😓 The problem</span>
            <h2 className={styles.sectionTitle}>Where the time goes today</h2>
          </div>
          <p className={styles.problemText}>{details.problem}</p>
        </div>
      </section>

      {/* ============== ONE REQUEST, STEP BY STEP ============== */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>🎯 An example</span>
            <h2 className={styles.sectionTitle}>One request, from asking to done</h2>
          </div>

          <div className={styles.workflowCard}>
            <div className={styles.workflowCardHeader}>
              <span className={styles.workflowDot} />
              <span className={styles.workflowDot} />
              <span className={styles.workflowDot} />
              <span className={styles.workflowCardTitle}>“{details.ask}”</span>
            </div>
            <ol className={styles.workflowSteps}>
              {details.steps.map((step) => (
                <li key={step} className={styles.workflowStep}>
                  <span className={styles.workflowStepArrow}>→</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className={styles.workflowCardFooter}>
              <span className={styles.workflowFooterText}>
                You decide the steps. The model works out what the user wants;
                your APIs do the work.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============== WHAT YOU BRING ============== */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>🔌 What you bring</span>
            <h2 className={styles.sectionTitle}>What this example needs from you</h2>
          </div>
          <div className={styles.outcomesGrid}>
            {details.bring.map((need) => (
              <div key={need} className={styles.outcomeCard}>
                <span className={styles.outcomeCheck}>✓</span>
                <p className={styles.outcomeText}>{need}</p>
              </div>
            ))}
          </div>
          <p className={styles.sectionSubtitle}>
            Import the endpoints from cURL or an OpenAPI file.{" "}
            <Link href="/documentation/">See how in the docs →</Link>
          </p>
        </div>
      </section>

      {/* ============== QUESTIONS ============== */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>💬 Questions</span>
            <h2 className={styles.sectionTitle}>What teams should ask first</h2>
          </div>
          <div className={styles.faq}>
            {details.faq.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============== RELATED ============== */}
      <section className={styles.section}>
        <div className={styles.related}>
          <h2 className={styles.sectionTitle}>
            {isCompanyType ? "Who else it suits" : "More worked examples"}
          </h2>
          <SlideRow label="More solutions" unit="examples">
            {related.map((item) => (
              <Link key={item.slug} href={`/solutions/${item.slug}/`} className={styles.relatedCard}>
                <h3>{item.subHeading}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </SlideRow>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2 className={styles.ctaTitle}>
            Ready to build {pageData.subHeading.toLowerCase()} on Sageion?
          </h2>
          <p className={styles.ctaSubtitle}>
            Book a call and we'll walk through the exact workflows for your use case,
            using your own APIs — no commitment, no procurement cycle.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact_us" className={styles.ctaPrimaryBtn}>
              Book a Demo →
            </Link>
            <Link href="/pricing" className={styles.ctaSecondaryBtn}>
              See Pricing
            </Link>
          </div>
          <div className={styles.ctaTrust}>
            <span>🔒 You own your users &amp; auth</span>
            <span>🖥️ Our cloud or your servers</span>
            <span>🌟 Start free with Pilot</span>
          </div>
        </div>
      </section>
    </div>
  );
}

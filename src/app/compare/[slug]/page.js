// src/app/compare/[slug]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../compare.module.css";
import { COMPARISONS, CHECKED, RETIRED, getComparison } from "../data";
import Matrix from "../Matrix";
import Cta from "../Cta";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...COMPARISONS.map((c) => c.slug), ...Object.keys(RETIRED)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (RETIRED[slug]) {
    return { title: "Moved | Sageion", robots: { index: false }, alternates: { canonical: RETIRED[slug] } };
  }
  const c = getComparison(slug);
  if (!c) return {};
  // Bing flags titles under ~35 characters; short ones get the audience added.
  const base = c.title.length < 40 ? `${c.title} for restaurant software` : c.title;
  const title = base.length <= 55 ? `${base} | Sageion` : base;
  return { title, description: c.metaDescription };
}

export default async function ComparisonPage({ params }) {
  const { slug } = await params;
  if (RETIRED[slug]) {
    // Static export has no server redirects, so the old address refreshes to the new one.
    return (
      <div className={styles.page}>
        <meta httpEquiv="refresh" content={`0;url=${RETIRED[slug]}`} />
        <p>
          This comparison has moved: <Link href={RETIRED[slug]}>continue here</Link>.
        </p>
      </div>
    );
  }
  const c = getComparison(slug);
  if (!c) notFound();

  return (
    <div className={styles.page}>
      <Link href="/compare/" className={styles.back}>← All comparisons</Link>

      <section className={styles.hero}>
        <span className={styles.badge}>Compare</span>
        <h1 className={styles.title}>
          Sageion vs <span className={styles.highlight}>{c.name}</span>
        </h1>
        <p className={styles.lead}>{c.intro}</p>
      </section>

      <section className={styles.section}>
        <div className={styles.twoCol}>
          <div className={styles.panel}>
            <h2>{c.name.includes(" and ") ? "What they do well" : `What ${c.name} does well`}</h2>
            <ul>{c.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className={`${styles.panel} ${styles.panelUs}`}>
            <h2>Where Sageion is different</h2>
            <ul>{c.difference.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      {c.sameJob && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{c.sameJob.title}</h2>
          <p className={styles.sectionSub}>{c.sameJob.intro}</p>
          <div className={styles.tableWrap}>
            <table className={styles.matrix}>
              <thead>
                <tr>
                  <th scope="col">Step</th>
                  <th scope="col">{c.name}</th>
                  <th scope="col">Sageion</th>
                </tr>
              </thead>
              <tbody>
                {c.sameJob.rows.map(([step, them, us]) => (
                  <tr key={step}>
                    <th scope="row" className={styles.rowName}>{step}</th>
                    <td>{them}</td>
                    <td>{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {c.evidence && (
        <section className={styles.section}>
          <div className={styles.panel}>
            <h2>What we could check outside their own site</h2>
            <ul>{c.evidence.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className={styles.checked}>
              Sageion is young too, so don&apos;t take our word either: try both with one of your own APIs.
            </p>
          </div>
        </section>
      )}

      <section className={styles.section}>
        <div className={styles.together}>
          <h2>Using both</h2>
          <p>{c.together}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Which fits you</h2>
        <div className={styles.pick}>
          <div>
            <h3>Choose {c.name} if</h3>
            <p>{c.pickThem}</p>
          </div>
          <div>
            <h3>Choose Sageion if</h3>
            <p>{c.pickUs}</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>At a glance</h2>
        <Matrix only={[c.slug]} />
      </section>

      {c.sources.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Sources</h2>
          <p className={styles.sectionSub}>{c.evidence ? "Their own pages and public reviews" : "Their own documentation"}, checked in {CHECKED}.</p>
          <ul className={styles.sources}>
            {c.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer nofollow">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Cta />
    </div>
  );
}

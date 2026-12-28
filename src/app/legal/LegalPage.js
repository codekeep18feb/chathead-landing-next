import Link from "next/link";
import styles from "./Legal.module.css";
import { LEGAL } from "./entity";

const PAGES = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/dpa", label: "Data processing" },
  { href: "/subprocessors", label: "Subprocessors" },
  { href: "/ai-transparency", label: "AI transparency" },
  { href: "/shared-responsibility", label: "Who secures what" },
  { href: "/security", label: "Security" },
];

// Shows a value; anything still in [brackets] is highlighted as unfinished.
export function V({ children }) {
  const text = String(children);
  return text.startsWith("[") ? <mark className={styles.todo}>{text}</mark> : <>{text}</>;
}

export default function LegalPage({ title, intro, updated, children }) {
  return (
    <div className={styles.page}>
      <nav className={styles.tabs} aria-label="Legal pages">
        {PAGES.map((p) => (
          <Link key={p.href} href={p.href} className={styles.tab}>{p.label}</Link>
        ))}
      </nav>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.meta}>
        {updated ? <>Last updated {updated}</> : <>Last updated {LEGAL.lastUpdated} · Effective <V>{LEGAL.effectiveDate}</V></>}
      </p>
      {intro && <p className={styles.intro}>{intro}</p>}
      <div className={styles.body}>{children}</div>
    </div>
  );
}

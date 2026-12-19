import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page not found | Sageion",
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>This page doesn&apos;t exist</h1>
        <p className={styles.text}>
          The link may be old or mistyped. Head back home, or try one of the pages below.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>Back to home</Link>
          <Link href="/contact_us/" className={styles.secondary}>Contact us</Link>
        </div>
        <nav className={styles.links} aria-label="Popular pages">
          <Link href="/pricing/">Pricing</Link>
          <Link href="/documentation/">Documentation</Link>
          <Link href="/security/">Security</Link>
          <Link href="/privacy/">Privacy</Link>
        </nav>
      </div>
    </main>
  );
}

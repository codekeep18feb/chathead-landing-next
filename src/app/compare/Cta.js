import Link from "next/link";
import styles from "./compare.module.css";

export default function Cta() {
  return (
    <section className={styles.cta}>
      <h2>See it on a real restaurant back end</h2>
      <p>Check stock, raise a purchase order, wait for the manager&apos;s approval: live, on a reference restaurant CRM.</p>
      <div className={styles.ctaRow}>
        <a className={styles.btnPrimary} href="https://demo.sageion.com/" target="_blank" rel="noopener noreferrer">
          Try the live demo →
        </a>
        <Link className={styles.btnSecondary} href="/contact_us">Talk to us</Link>
      </div>
    </section>
  );
}

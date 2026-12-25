import Link from "next/link";
import styles from "./compare.module.css";
import { JOBS, MATRIX, CHECKED } from "./data";

const MARK = { yes: "✓ Yes", claimed: "○ They say so", partly: "◐ Partly", no: "— No", build: "You build it" };

export default function Matrix({ only }) {
  const rows = only ? MATRIX.filter((r) => r.slug === null || only.includes(r.slug)) : MATRIX;
  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.matrix}>
          <thead>
            <tr>
              <th scope="col">What you need</th>
              {JOBS.map((j) => (
                <th key={j.key} scope="col">{j.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className={r.slug === null ? styles.usRow : undefined}>
                <th scope="row" className={styles.rowName}>
                  {r.slug ? <Link href={`/compare/${r.slug}/`}>{r.name}</Link> : r.name}
                </th>
                {JOBS.map((j) => {
                  const [level, note] = r.cells[j.key];
                  return (
                    <td key={j.key}>
                      <span className={styles.cell}>
                        <span className={`${styles.mark} ${styles[level]}`}>{MARK[level]}</span>
                        <span className={styles.note}>{note}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.legend}>
        <span><b className={styles.yes}>✓ Yes</b> in the product</span>
        <span><b className={styles.claimed}>○ They say so</b> on their site, but we found no manual or review that confirms it</span>
        <span><b className={styles.partly}>◐ Partly</b> needs code you write, a paid add-on or a special licence</span>
        <span><b className={styles.no}>— No</b> not what the product does</span>
      </div>
      <p className={styles.checked}>
        Checked against each product&apos;s own documentation, or its website where it has none, in {CHECKED}. These products change
        quickly; if something here is out of date, tell us at support@sageion.com and we will fix it.
      </p>
    </>
  );
}

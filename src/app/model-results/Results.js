"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../compare/compare.module.css";

const URL_LIST = "https://licence-issuer2.sageion.com/prod/model_results";
const WHERE = { provider: "At the provider", "own server": "Customer's own model server", "this server": "Same server as Sageion" };
const STEP = { intent: "Pick a skill, read details", answer: "Write the answer", format: "Tidy the answer" };

const share = (n, whole) => (whole ? `${Math.round((100 * n) / whole)}%` : "–");
const or = (value, unit) => (value === null || value === undefined ? "–" : `${value} ${unit}`);
// We only know the hardware of the server Sageion runs on.
const hardware = (row, m) =>
  row.where === "this server" ? `${m.processor}, ${m.cpus ?? "?"} CPUs, ${m.memory_gb ?? "?"} GB` : "–";
const INSTALL = { test: "Test", production: "Production", cloud: "Sageion Cloud" };
const when = (r) => (r.from === r.to ? r.to : `${r.from} to ${r.to}`);

export function Table({ title, sub, heads, rows }) {
  if (!rows.length) return null;
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionSub}>{sub}</p>
      <div className={styles.tableWrap}>
        <table className={styles.matrix}>
          <thead>
            <tr>
              {heads.map((h, i) => (
                // The name column stays in view while the table scrolls: keep it narrow, so the numbers fit on a phone.
                <th key={h} scope="col" style={i ? undefined : { width: 150 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells], i) => (
              <tr key={i}>
                <th scope="row" className={styles.rowName}>{name}</th>
                {cells.map((c, k) => (
                  <td key={k}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Results() {
  const [results, setResults] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(URL_LIST)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((out) => setResults(out.data || []))
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <p className={styles.lead} role="status">The results could not be loaded. Please try again later.</p>;
  if (!results) return <p className={styles.lead} role="status">Loading results…</p>;
  if (!results.length) {
    return (
      <p className={styles.lead} style={{ textAlign: "center", marginBottom: 56 }} role="status">
        No customer reports yet. Be the first: switch to another model on the setup you have, use it for a few days, and{" "}
        <Link href="/contact_us">tell us how it went</Link>.
      </p>
    );
  }

  const skills = results.flatMap((r) => r.models.map((m) => [r, m])).sort((a, b) => b[1].questions - a[1].questions);
  const steps = results.flatMap((r) => (r.steps || []).map((s) => [r, s])).sort((a, b) => b[1].calls - a[1].calls);
  return (
    <>
      <Table
        title="Picking the right skill"
        sub="Out of all the questions people asked."
        heads={["Model", "Runs", "Questions", "Started a skill", "No skill", "Unsure", "Failed", "Corrected by an admin", "Thumbs down", "Usual time", "Install", "Days"]}
        rows={skills.map(([r, m]) => [
          m.model, WHERE[m.where] || m.where, m.questions, share(m.started, m.questions), share(m.no_skill, m.questions), share(m.unsure, m.questions),
          share(m.failed, m.questions), m.reviewed ? `${m.corrected} of ${m.reviewed} checked` : "None checked", m.guest_down,
          or(m.seconds_middle, "s"), INSTALL[r.install] || "–", when(r),
        ])}
      />
      <Table
        title="Speed"
        sub="One line per step of a question. The slow time is the one 95 of 100 calls stay under."
        heads={["Model", "Step", "Runs", "Hardware", "Calls", "Failed", "Usual time", "Slow time", "Reads", "Writes"]}
        rows={steps.map(([r, s]) => [
          s.model, STEP[s.step] || s.step, WHERE[s.where] || s.where, hardware(s, r.machine), s.calls, share(s.failed, s.calls),
          or(s.seconds_middle, "s"), or(s.seconds_slow, "s"), or(s.read_per_second, "tokens/s"), or(s.write_per_second, "tokens/s"),
        ])}
      />
    </>
  );
}

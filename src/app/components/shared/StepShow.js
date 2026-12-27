"use client";

import { useState } from "react";
import ProductClip from "./ProductClip";
import styles from "./StepShow.module.css";

/* Steps on one side, the real product doing that step on the other (LAND-89).
   When a clip ends the next step opens. Choosing a step plays it; the button stops all movement. */
export default function StepShow({ steps, label }) {
  const [open, setOpen] = useState(0);
  const [round, setRound] = useState(0);
  const [paused, setPaused] = useState(false);

  const show = (i) => {
    setOpen(i);
    setRound((r) => r + 1);
  };

  return (
    <div className={styles.panel} role="group" aria-label={label}>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.step}>
            <button
              type="button"
              className={styles.step}
              aria-pressed={i === open}
              onClick={() => {
                setPaused(false);
                show(i);
              }}
            >
              <span className={styles.number} aria-hidden="true">{`0${i + 1}`}</span>
              <span className={styles.words}>
                <strong>{s.step}</strong>
                <span>{s.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.stage}>
        <div className={styles.frame}>
          <ProductClip
            key={`${open}-${round}`}
            name={steps[open].clip}
            className={styles.clip}
            paused={paused}
            onEnded={() => show((open + 1) % steps.length)}
          />
        </div>
        <div className={styles.under}>
          <span>{steps[open].caption}</span>
          <button type="button" onClick={() => setPaused((p) => !p)}>
            {paused ? "▶ Play" : "❚❚ Pause"}
          </button>
        </div>
      </div>
    </div>
  );
}

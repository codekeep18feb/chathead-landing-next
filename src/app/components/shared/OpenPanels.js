"use client";

import { useState } from "react";
import SlideRow from "./SlideRow";
import styles from "./OpenPanels.module.css";

/* Panels side by side: the one you point at (or tab to, or tap) opens, the others fold to their icon
   and name. On small screens the same panels are a row to swipe. Every panel's text is in the HTML. */
export default function OpenPanels({ label, items }) {
  const [open, setOpen] = useState(0);
  return (
    <SlideRow label={label} fit className={styles.panels}>
      {items.map((item, i) => (
        <div
          key={item.title}
          className={styles.panel}
          data-open={i === open || undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
        >
          <button type="button" className={styles.head} aria-label={item.title} aria-expanded={i === open}>
            <span className={styles.icon} aria-hidden="true">{item.icon}</span>
            <span className={styles.name}>{item.title}</span>
          </button>
          <div className={styles.body}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            {item.foot}
          </div>
        </div>
      ))}
    </SlideRow>
  );
}

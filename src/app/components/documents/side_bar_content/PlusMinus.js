// + when closed, − when open. Without `open` it follows the <details> around it (CSS only).
import styles from "./renderingToolSty.module.css";

export const PlusMinus = ({ open }) => (
  <span
    aria-hidden="true"
    className={`${styles.plusMinus} ${open === undefined ? styles.plusMinusAuto : open ? styles.plusMinusOpen : ""}`}
  />
);

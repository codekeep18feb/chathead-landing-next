import React from "react";
import { FiX } from "react-icons/fi";
import styles from "./Modal.module.css";

const Modal = ({ title, children, onClose }) => {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{title}</h2>
          <button type="button" onClick={onClose} className={styles.closeBtn} aria-label="Close">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;

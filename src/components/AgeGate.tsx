"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";
import { Topo } from "./Topo";
import styles from "./AgeGate.module.css";
import { useFocusTrap } from "@/lib/useFocusTrap";

const STORAGE_KEY = "rx_age";

/**
 * Blocking first-visit age confirmation. Renders nothing until we have read
 * sessionStorage on the client, so the server markup never shows the gate to a
 * returning visitor mid-session.
 */
export function AgeGate() {
  const [verified, setVerified] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const checkboxId = useId();

  useEffect(() => {
    let passed = false;
    try {
      passed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // Blocked storage: show the gate, it just won't be remembered.
    }
    setVerified(passed);
  }, []);

  const blocking = verified === false;

  // No onEscape: this gate is not dismissible.
  useFocusTrap(cardRef, blocking);

  // Freeze the page behind the gate.
  useEffect(() => {
    if (!blocking) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [blocking]);

  if (!blocking) return null;

  const enter = () => {
    if (!checked) {
      setError(true);
      return;
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Non-fatal; the visitor is through for this page view.
    }
    setVerified(true);
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
    >
      <Topo opacity={0.06} />
      <div className={styles.card} ref={cardRef}>
        <div className={`label ${styles.eyebrow}`}>RAKSI · Himalayan Spirit</div>
        <h2 id="age-gate-heading" className={styles.heading}>
          Made at 2,600m.
          <br />
          Not for minors.
        </h2>
        <p className={styles.body}>
          Confirm you&rsquo;re of legal drinking age where you live.
        </p>
        <label className={styles.check} htmlFor={checkboxId}>
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={(e) => {
              setChecked(e.target.checked);
              setError(false);
            }}
          />
          <span>I am of legal drinking age</span>
        </label>
        {error && (
          <p className={styles.error} role="alert">
            — confirm your age to enter —
          </p>
        )}
        <Button onClick={enter} full>
          Enter
        </Button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import styles from "./ElevationRail.module.css";

const SUMMIT = 2600;

const zoneFor = (elevation: number) =>
  elevation > 2200
    ? "THE RIDGE"
    : elevation > 1500
      ? "THE TERRACES"
      : elevation > 800
        ? "THE VILLAGE"
        : elevation > 300
          ? "THE VALLEY FLOOR"
          : "THE GLASS";

/**
 * Left-hand altitude gauge. Scrolling the page is a descent: elevation runs
 * from 2,600m at the top to 0m at the bottom.
 */
export function ElevationRail() {
  const [elevation, setElevation] = useState(SUMMIT);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Guard the case where the page is shorter than the viewport.
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setElevation(Math.round(SUMMIT * (1 - progress)));
    };

    update();
    // A second pass after layout settles (fonts, images) gets the first
    // reading right on a restored scroll position.
    const raf = requestAnimationFrame(update);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={styles.rail} aria-hidden="true">
      <div className={styles.vertical}>ALTITUDE</div>
      <div className={styles.track}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <div key={t} className={styles.tick} style={{ top: `${t * 100}%` }} />
        ))}
        <div
          className={styles.marker}
          style={{ top: `${(1 - elevation / SUMMIT) * 100}%` }}
        />
      </div>
      <div className={styles.readout}>{elevation.toLocaleString("en-US")}m</div>
      <div className={styles.zone}>{zoneFor(elevation)}</div>
    </div>
  );
}

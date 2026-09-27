import Link from "next/link";
import styles from "./Footer.module.css";

/**
 * In-page anchors point at real sections. TODO(launch): the remaining `#` links
 * need real destinations (shipping, returns, age policy, privacy, gifting).
 */
const COLUMNS: [heading: string, links: [label: string, href: string][]][] = [
  [
    "Drink",
    [
      ["The Bottle", "#bottle"],
      ["How to Serve", "#serve"],
      ["Gift a Bottle", "#"],
    ],
  ],
  [
    "Valley",
    [
      ["Origin", "#origin"],
      ["Field Notes", "#notes"],
      ["Visit Myagdi", "#"],
    ],
  ],
  [
    "Info",
    [
      ["Shipping", "#"],
      ["Returns", "#"],
      ["Age Policy", "#"],
      ["Privacy", "#"],
    ],
  ],
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <div className={styles.mark}>RAKSI</div>
            <div className={styles.tagline}>
              Himalayan Spirit · Myagdi, Nepal
            </div>
            <p className={styles.blurb}>
              Wild-fermented kodo millet spirit, distilled in copper over wood
              fire. Small batches from Myagdi.
            </p>
          </div>

          {COLUMNS.map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h2 className={styles.colHead}>{heading}</h2>
              <ul className={styles.colLinks}>
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className={styles.colLink}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <span className={styles.bottomLine}>
            © 2026 RAKSI. PLEASE DRINK RESPONSIBLY. 21+
          </span>
          <span className={styles.bottomLine}>
            28.36°N 83.57°E — MYAGDI, NEPAL
          </span>
        </div>
      </div>
    </footer>
  );
}

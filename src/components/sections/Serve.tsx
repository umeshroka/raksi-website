import { Reveal } from "@/components/Reveal";
import styles from "./Serve.module.css";

/** Traditional serves only — deliberately no cocktails. */
const SERVES: [temp: string, title: string, body: string][] = [
  [
    "ROOM TEMPERATURE",
    "As poured",
    "The default. Grain and a little smoke up front, dry finish. How it’s served in the village.",
  ],
  [
    "WARM",
    "Gently heated",
    "Traditional in the cold months. Heat brings the aromatics forward. Serve in a small cup.",
  ],
  [
    "CHILLED",
    "From the fridge",
    "Softer and quieter. The edges round off and it drinks lighter.",
  ],
  [
    "ON ICE",
    "A single cube",
    "Slowly opens up as the ice melts. A little softer with each sip.",
  ],
];

export function Serve() {
  return (
    <section id="serve" className={styles.serve}>
      <div className={styles.inner}>
        <Reveal className={`sectionHead ${styles.head}`}>
          <div>
            <div className={`label ${styles.eyebrow}`}>How it&rsquo;s drunk</div>
            <h2 className="h2">
              Neat, <em>the traditional way.</em>
            </h2>
          </div>
          <p className="sectionLede">
            Raksi has always been a sipping spirit. Nothing is added to it — only
            the temperature changes.
          </p>
        </Reveal>

        <ul className={styles.grid}>
          {SERVES.map(([temp, title, body], i) => (
            <Reveal as="li" key={temp} delay={i * 100} className={styles.cell}>
              <div className={styles.temp}>{temp}</div>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.body}>{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

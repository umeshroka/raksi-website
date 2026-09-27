import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { Topo } from "@/components/Topo";
import styles from "./Hero.module.css";

const PROCESS = [
  "KODO MILLET",
  "WILD FERMENTED",
  "COPPER POT · WOOD FIRE",
  "NOTHING ADDED",
];

export function Hero() {
  return (
    <section className={styles.hero}>
      <Topo opacity={0.08} />

      <div className={styles.grid}>
        <div>
          <div className={styles.coords}>
            28.36° N — 83.57° E · MYAGDI DISTRICT, NEPAL
          </div>
          <h1 className={styles.wordmark}>Raksi</h1>
          <p className={styles.subline}>a spirit from the Himalayan valleys</p>
          <p className={styles.lede}>
            Raksi has been made in the hills of Nepal for generations —
            wild-fermented from kodo millet and distilled in copper over a wood
            fire. This is that spirit, made the same way, in Myagdi, at 2,600
            metres.
          </p>
          <div className={styles.actions}>
            <Button href="#bottle">The bottle</Button>
            <Button ghost href="#origin">
              How it&rsquo;s made ↓
            </Button>
          </div>
        </div>

        <div className={styles.photoFrame}>
          <Photo
            id="hero"
            alt="Terraced Himalayan hillsides above a valley in Myagdi District, Nepal"
            height={560}
            sizes="(max-width: 980px) 84vw, 42vw"
            priority
            caption="placeholder · replace with hero photo"
          />
        </div>
      </div>

      <div className={styles.strip}>
        {PROCESS.map((item) => (
          <span key={item} className={styles.stripItem}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

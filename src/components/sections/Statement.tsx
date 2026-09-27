import { Reveal } from "@/components/Reveal";
import styles from "./Statement.module.css";

export function Statement() {
  return (
    <section id="origin" className={styles.statement}>
      <Reveal className={styles.inner}>
        <div className={styles.eyebrow}>What it is</div>
        <h2 className={styles.heading}>
          You&rsquo;ve drunk Japan&rsquo;s whisky.
          <br />
          Mexico&rsquo;s mezcal.
          <br />
          <em>You&rsquo;ve never drunk the Himalaya.</em>
        </h2>
        <p className={styles.body}>
          Raksi is Nepal&rsquo;s home spirit — poured at festivals, offered to
          guests, shared after work. Ours is made in Myagdi, the traditional way.
          We bottle it in small batches and send it further than it usually goes.
        </p>
      </Reveal>
    </section>
  );
}

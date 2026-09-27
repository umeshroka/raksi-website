import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import styles from "./Terraces.module.css";

export function Terraces() {
  return (
    <section className={styles.band}>
      <Photo
        id="valley"
        alt="A wide view of terraced hillsides in Myagdi District, Nepal"
        height={460}
        sizes="100vw"
        caption="placeholder · Myagdi terraces"
      />
      <div className={styles.overlay}>
        <Reveal className={styles.card}>
          <div className={styles.place}>Myagdi District, Nepal</div>
          <h2 className={styles.title}>The terraces of Myagdi</h2>
        </Reveal>
      </div>
    </section>
  );
}

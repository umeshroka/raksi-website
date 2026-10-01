import styles from "./Press.module.css";

const CNN_URL = "https://www.cnn.com/travel/article/most-delicious-drinks-world/";

/** TODO(launch): confirm the CNN Travel mention wording with legal. */
export function Press() {
  return (
    <section className={styles.press}>
      <a
        href={CNN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.line}
      >
        RAKSI WAS NAMED ONE OF CNN TRAVEL&rsquo;S 50 MOST DELICIOUS DRINKS IN THE
        WORLD
      </a>
    </section>
  );
}

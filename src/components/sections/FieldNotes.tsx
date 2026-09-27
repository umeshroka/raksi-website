import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import type { PhotoId } from "@/lib/photos";
import styles from "./FieldNotes.module.css";

type Specimen = {
  no: string;
  latin: string;
  /** Mono meta line under the card title. */
  common: string;
  title: string;
  body: string;
  photo: PhotoId;
  alt: string;
  data: [value: string, key: string][];
};

const SPECIMENS: Specimen[] = [
  {
    no: "Nº 01",
    latin: "Paspalum scrobiculatum",
    common: "Kodo millet · the grain",
    title: "An ancient hill grain",
    body: "Kodo millet has been grown on these terraced Himalayan slopes for thousands of years. It’s hardy, small, and well suited to altitude — and it’s the only grain in the bottle.",
    photo: "millet",
    alt: "A hillside millet field on terraced slopes in Nepal's Annapurna region",
    data: [
      ["100%", "kodo millet"],
      ["Local", "terraces, Myagdi"],
    ],
  },
  {
    no: "Nº 02",
    latin: "Marcha",
    common: "The starter · wild fermentation",
    title: "A living starter culture",
    body: "Fermentation begins with marcha — a traditional starter cake made from wild yeasts and local plants, passed down from generation to generation. It’s the same idea behind natural wine and village mezcal: let the place do the work.",
    photo: "marcha",
    alt: "A round, dried fermentation starter cake, similar in form to marcha",
    data: [
      ["Wild", "yeasts, nothing added"],
      ["Generations", "passed down"],
    ],
  },
  {
    no: "Nº 03",
    latin: "Copper pot · wood fire",
    common: "Distillation",
    title: "Copper over open fire",
    body: "The fermented mash is distilled in a copper pot heated over a wood fire, the way it’s done in the village. It’s slow work and the batches are small, which is how the spirit stays clean and bright.",
    photo: "still",
    alt: "A woman tending a wood fire under a still, at a village distillery in Nepal",
    data: [
      ["Copper", "pot still"],
      ["Wood", "open fire"],
    ],
  },
];

export function FieldNotes() {
  return (
    <section id="notes" className={styles.notes}>
      <div className={styles.inner}>
        <Reveal className={`sectionHead ${styles.head}`}>
          <div>
            <div className={`label ${styles.eyebrow}`}>
              Field Notes · From the Valley
            </div>
            <h2 className="h2">
              Three things that
              <br />
              make it what it is.
            </h2>
          </div>
          <p className="sectionLede">
            The grain, the starter, and the still. None of it is complicated. All
            of it is local.
          </p>
        </Reveal>

        <ul className={styles.grid}>
          {SPECIMENS.map((s, i) => (
            <Reveal as="li" key={s.no} delay={i * 110}>
              <article className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.specimenNo}>SPECIMEN {s.no}</span>
                  <span className={styles.latin}>{s.latin}</span>
                </div>
                <Photo
                  id={s.photo}
                  alt={s.alt}
                  height={220}
                  sizes="(max-width: 980px) 84vw, 28vw"
                  className={styles.cardPhoto}
                />
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                  <div className={styles.cardMeta}>{s.common}</div>
                  <p className={styles.cardText}>{s.body}</p>
                  <div className={styles.dataRow}>
                    {s.data.map(([value, key]) => (
                      <div key={key}>
                        <div className={styles.dataValue}>{value}</div>
                        <div className={styles.dataKey}>{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { useCart } from "@/lib/cart";
import { PRODUCT, formatPrice } from "@/lib/product";
import styles from "./Bottle.module.css";

const SPECS: [key: string, value: string][] = [
  ["GRAIN", "Kodo millet"],
  ["FERMENT", "Wild, marcha"],
  ["STILL", "Copper, wood fire"],
];

export function Bottle() {
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);

  const addToOrder = () => {
    add(
      {
        id: PRODUCT.id,
        name: PRODUCT.name,
        batch: PRODUCT.batch,
        vol: PRODUCT.vol,
        price: PRODUCT.price,
      },
      qty,
    );
  };

  return (
    <section id="bottle" className={styles.bottle}>
      <div className={styles.grid}>
        <Reveal>
          <div className={styles.photoFrame}>
            <Photo
              id="product"
              alt="A bottle of Raksi, a clear Himalayan spirit"
              height={620}
              sizes="(max-width: 980px) 84vw, 46vw"
              caption="placeholder · replace with bottle shot"
            />
            <div className={styles.batchChip}>{PRODUCT.batch.toUpperCase()}</div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={`label ${styles.eyebrow}`}>
            The bottle · one expression
          </div>
          <h2 className={styles.name}>{PRODUCT.name}</h2>
          <div className={styles.sub}>{PRODUCT.sub}</div>
          <p className={styles.notes}>{PRODUCT.notes}</p>
          <div className={styles.spec}>
            {PRODUCT.vol} · {PRODUCT.batch} · Myagdi, Nepal
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(PRODUCT.price)}</span>
            <span className={styles.priceMeta}>
              per bottle · ships from Kathmandu
            </span>
          </div>

          <div className={styles.buyRow}>
            <div className={styles.stepper}>
              <button
                type="button"
                className={styles.stepBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className={styles.stepQty} aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                className={styles.stepBtn}
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <Button onClick={addToOrder} className={styles.addBtn}>
              Add to order
            </Button>
          </div>

          <div className={styles.specTable}>
            {SPECS.map(([key, value]) => (
              <div key={key} className={styles.specCell}>
                <div className={styles.specKey}>{key}</div>
                <div className={styles.specValue}>{value}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

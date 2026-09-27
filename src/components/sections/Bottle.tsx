"use client";

import { useId, useState } from "react";
import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { submitInterest } from "@/lib/interest";
import { PRODUCT, formatPrice } from "@/lib/product";
import styles from "./Bottle.module.css";

const SPECS: [key: string, value: string][] = [
  ["GRAIN", "Kodo millet"],
  ["FERMENT", "Wild, marcha"],
  ["STILL", "Copper, wood fire"],
];

/**
 * There's no checkout yet — this is a pre-launch interest form, not a buy
 * flow. It shares its backend (and its recipient) with the newsletter band;
 * see src/app/api/interest/route.ts.
 */
export function Bottle() {
  const [qty, setQty] = useState(1);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const emailId = useId();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setState("sending");
    setError(null);
    const result = await submitInterest(email, "bottle", qty);
    if (result.ok) {
      setState("done");
    } else {
      setState("idle");
      setError(result.message);
    }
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

          {state === "done" ? (
            <div className={styles.thanks}>
              <span className={styles.thanksText}>
                Thanks — we&rsquo;ll be in touch.
              </span>
            </div>
          ) : (
            <>
              <form className={styles.buyRow} onSubmit={submit}>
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

                <label className="srOnly" htmlFor={emailId}>
                  Email address
                </label>
                <input
                  id={emailId}
                  className={styles.emailField}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  autoComplete="email"
                  required
                />

                <Button
                  type="submit"
                  className={styles.interestBtn}
                  aria-label={`I'm interested in ${qty} ${qty === 1 ? "bottle" : "bottles"}`}
                >
                  {state === "sending" ? "Sending…" : "I'm interested"}
                </Button>
              </form>
              {error && (
                <p className={styles.notice} role="alert">
                  {error}
                </p>
              )}
            </>
          )}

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

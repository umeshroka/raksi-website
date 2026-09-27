"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { Photo } from "./Photo";
import { IconClose } from "./Icons";
import { countOf, subtotalOf, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/product";
import { useFocusTrap } from "@/lib/useFocusTrap";
import styles from "./CartDrawer.module.css";

export function CartDrawer() {
  const lines = useCart((s) => s.lines);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const bump = useCart((s) => s.bump);
  const remove = useCart((s) => s.remove);

  const drawerRef = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const count = countOf(lines);
  const subtotal = subtotalOf(lines);

  const close = () => setOpen(false);
  useFocusTrap(drawerRef, open, close);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Clear any stale checkout message when the drawer reopens.
  useEffect(() => {
    if (open) setNotice(null);
  }, [open]);

  const checkout = async () => {
    setPending(true);
    setNotice(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: lines.map(({ id, qty }) => ({ id, qty })),
        }),
      });
      const data: { url?: string; message?: string } = await res.json();

      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setNotice(data.message ?? "Checkout is unavailable right now.");
    } catch {
      setNotice("Couldn’t reach checkout. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className={[styles.backdrop, open && styles.backdropOpen]
          .filter(Boolean)
          .join(" ")}
        onClick={close}
      />

      <div
        ref={drawerRef}
        className={[styles.drawer, open && styles.drawerOpen]
          .filter(Boolean)
          .join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        aria-hidden={!open}
      >
        <div className={styles.head}>
          <div>
            <div className={styles.title}>Your order</div>
            <div className={styles.count}>
              {count} {count === 1 ? "bottle" : "bottles"}
            </div>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={close}
            aria-label="Close your order"
          >
            <IconClose />
          </button>
        </div>

        <div className={styles.body}>
          {lines.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyTitle}>Nothing here yet</div>
              <div className={styles.emptyMeta}>
                SMALL BATCH · SHIPS FROM KATHMANDU
              </div>
            </div>
          ) : (
            <ul className={styles.lines}>
              {lines.map((line) => (
                <li key={line.id} className={styles.line}>
                  <div className={styles.thumb}>
                    <Photo id="bottle" alt="Raksi bottle" sizes="60px" />
                  </div>
                  <div className={styles.lineMain}>
                    <div className={styles.lineName}>
                      {line.name} · {line.batch}
                    </div>
                    <div className={styles.lineMeta}>{line.vol}</div>
                    <div className={styles.lineFoot}>
                      <div className={styles.stepper}>
                        <button
                          type="button"
                          className={styles.stepBtn}
                          onClick={() => bump(line.id, -1)}
                          aria-label={`Decrease quantity of ${line.name}`}
                        >
                          −
                        </button>
                        <span className={styles.stepQty} aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          className={styles.stepBtn}
                          onClick={() => bump(line.id, 1)}
                          aria-label={`Increase quantity of ${line.name}`}
                        >
                          +
                        </button>
                      </div>
                      <div className={styles.linePrice}>
                        {formatPrice(line.price * line.qty)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => remove(line.id)}
                    aria-label={`Remove ${line.name} from your order`}
                  >
                    <IconClose />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className={styles.foot}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>Subtotal</span>
              <span className={styles.subtotalValue}>{formatPrice(subtotal)}</span>
            </div>
            <Button full onClick={checkout} className={styles.checkoutBtn}>
              {pending ? "One moment…" : "Checkout"}
            </Button>
            <Button ghost full onClick={close} className={styles.keepBrowsing}>
              Keep browsing
            </Button>
            {notice && (
              <p className={styles.notice} role="status">
                {notice}
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

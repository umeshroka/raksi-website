"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconBag, IconMenu, IconMoon, IconSun } from "./Icons";
import { useTheme } from "@/lib/useTheme";
import { countOf, useCart } from "@/lib/cart";
import styles from "./Nav.module.css";

const LINKS: [label: string, href: string][] = [
  ["Origin", "#origin"],
  ["Field Notes", "#notes"],
  ["Serve", "#serve"],
  ["The Bottle", "#bottle"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggle } = useTheme();

  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.setOpen);
  const count = countOf(lines);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile menu covers the page; don't let the page scroll behind it.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={[styles.header, scrolled && styles.scrolled]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={styles.inner}>
          <Link href="#top" className={styles.logo}>
            <span className={styles.logoMark}>RAKSI</span>
            <span className={styles.logoPlace}>MYAGDI · NEPAL</span>
          </Link>

          <nav className={styles.links} aria-label="Sections">
            {LINKS.map(([label, href]) => (
              <Link key={label} href={href} className={styles.link}>
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.themeBtn}
              onClick={toggle}
              aria-label="Switch between the day and night theme"
            >
              <span className={styles.forDark}>
                <IconSun />
                <span className={styles.themeLabel}>DAY</span>
              </span>
              <span className={styles.forLight}>
                <IconMoon />
                <span className={styles.themeLabel}>NIGHT</span>
              </span>
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => openCart(true)}
              aria-label={
                count > 0
                  ? `Open your order, ${count} ${count === 1 ? "bottle" : "bottles"}`
                  : "Open your order"
              }
            >
              <span className={styles.bagWrap}>
                <IconBag />
                {count > 0 && <span className={styles.badge}>{count}</span>}
              </span>
            </button>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <IconMenu open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={[styles.mobileMenu, menuOpen && styles.mobileMenuOpen]
          .filter(Boolean)
          .join(" ")}
      >
        {LINKS.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}

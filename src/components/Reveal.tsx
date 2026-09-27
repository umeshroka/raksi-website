"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./Reveal.module.css";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger within a grid, in ms. */
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: "div" | "li" | "section";
};

/** Fades content in once, 30px up, when it first enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shown = visible || reduced;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={[styles.reveal, shown && styles.visible, className]
        .filter(Boolean)
        .join(" ")}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

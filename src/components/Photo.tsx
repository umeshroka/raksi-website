"use client";

import Image from "next/image";
import { useState } from "react";
import { PHOTOS, fallbackFor, type PhotoId } from "@/lib/photos";
import styles from "./Photo.module.css";

type PhotoProps = {
  id: PhotoId;
  alt: string;
  /** Fixed pixel height, or omit to fill the parent (which must be positioned). */
  height?: number | string;
  /** `sizes` for the responsive srcset. Defaults to full viewport width. */
  sizes?: string;
  priority?: boolean;
  /** Placeholder label chip. TODO(launch): drop once real photos land. */
  caption?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function Photo({
  id,
  alt,
  height = "100%",
  sizes = "100vw",
  priority = false,
  caption,
  className,
  style,
}: PhotoProps) {
  const [src, setSrc] = useState<string>(PHOTOS[id]);

  return (
    <div
      className={[styles.frame, className].filter(Boolean).join(" ")}
      style={{ height, ...style }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={styles.img}
        onError={() => setSrc(fallbackFor(id))}
        unoptimized={src.startsWith("https://picsum.photos")}
      />
      {caption && <span className={styles.caption}>{caption}</span>}
    </div>
  );
}

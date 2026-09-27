"use client";

import { useCallback } from "react";

export type Theme = "dark" | "light";

/**
 * The live theme lives on <html data-theme>, stamped by the pre-paint script in
 * layout.tsx. Reading and writing the attribute directly — rather than mirroring
 * it in React state — keeps the server and client markup identical, so the
 * toggle never renders the wrong state during hydration.
 */
export function useTheme() {
  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("rx_theme", next);
    } catch {
      // Private browsing / blocked storage: the toggle still works for the session.
    }
  }, []);

  return { toggle };
}

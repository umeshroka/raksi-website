"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartLine = {
  id: string;
  name: string;
  batch: string;
  vol: string;
  price: number;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  bump: (id: string, delta: number) => void;
  remove: (id: string) => void;
  setOpen: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,

      add: (line, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.id === line.id);
          const lines = existing
            ? s.lines.map((l) =>
                l.id === line.id ? { ...l, qty: l.qty + qty } : l,
              )
            : [...s.lines, { ...line, qty }];
          // Adding always reveals the drawer.
          return { lines, open: true };
        }),

      // Stepping a line to 0 removes it.
      bump: (id, delta) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l))
            .filter((l) => l.qty > 0),
        })),

      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),

      setOpen: (open) => set({ open }),
    }),
    {
      name: "rx_cart",
      storage: createJSONStorage(() => localStorage),
      // `open` is ephemeral — never restore a drawer on page load.
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);

export const countOf = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.qty, 0);

export const subtotalOf = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.price * l.qty, 0);

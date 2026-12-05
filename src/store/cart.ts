"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CurrencyCode } from "@/lib/currency";

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (line, qty = 1) =>
        set((s) => {
          const key = `${line.slug}__${line.color}__${line.size}`;
          const existing = s.lines.find((l) => l.key === key);
          if (existing) {
            return { lines: s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l)) };
          }
          return { lines: [{ ...line, key, qty }, ...s.lines] };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(9, qty) } : l)),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "vivant-bag", skipHydration: true },
  ),
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty * l.price, 0);

type WishState = {
  slugs: string[];
  toggle: (slug: string) => boolean;
  has: (slug: string) => boolean;
};

export const useWishlist = create<WishState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const on = !get().slugs.includes(slug);
        set((s) => ({ slugs: on ? [slug, ...s.slugs] : s.slugs.filter((x) => x !== slug) }));
        return on;
      },
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: "vivant-wishlist", skipHydration: true },
  ),
);

type CurrencyState = { code: CurrencyCode; set: (code: CurrencyCode) => void };

export const useCurrency = create<CurrencyState>()(
  persist((set) => ({ code: "USD", set: (code) => set({ code }) }), { name: "vivant-currency", skipHydration: true }),
);

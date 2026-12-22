"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = { slug: string; name: string; price: number; image: string; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const [hydrated, setHydrated] = useState(false);

  // Load the saved cart after mount (keeps server and client markup identical).
  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("pcu-cart") || "[]");
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((i) => i && typeof i.slug === "string" && typeof i.price === "number" && typeof i.qty === "number" && i.qty > 0);
        // Older saved carts point at the pre-WebP image files.
        const migrated = valid.map((i) => (typeof i.image === "string" ? { ...i, image: i.image.replace(/(\/images\/pexels-\d+)\.jpg$/, "$1.webp") } : i));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(migrated);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("pcu-cart", JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((a, i) => a + i.qty, 0);
    const subtotal = items.reduce((a, i) => a + i.qty * i.price, 0);
    return {
      items,
      count,
      subtotal,
      open,
      setOpen,
      add: (item, qty = 1) => {
        setItems((prev) => {
          const found = prev.find((p) => p.slug === item.slug);
          if (found) return prev.map((p) => (p.slug === item.slug ? { ...p, qty: p.qty + qty } : p));
          return [...prev, { ...item, qty }];
        });
        setOpen(true);
      },
      remove: (slug) => setItems((prev) => prev.filter((p) => p.slug !== slug)),
      setQty: (slug, qty) =>
        setItems((prev) => (qty <= 0 ? prev.filter((p) => p.slug !== slug) : prev.map((p) => (p.slug === slug ? { ...p, qty } : p)))),
      clear: () => setItems([]),
    };
  }, [items, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

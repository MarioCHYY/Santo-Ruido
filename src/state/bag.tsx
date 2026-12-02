import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { Product } from "@/data/catalog";

export interface Line { product: Product; size: string; qty: number }

interface Bag {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (product: Product, size: string) => void;
  change: (index: number, delta: number) => void;
  /** the last thing added, for the little notice; changes on every add */
  notice: { text: string; id: number } | null;
}

const Ctx = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState<Bag["notice"]>(null);
  const n = useRef(0);

  const add = useCallback((product: Product, size: string) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.product.id === product.id && l.size === size);
      if (i < 0) return [...ls, { product, size, qty: 1 }];
      return ls.map((l, k) => (k === i ? { ...l, qty: l.qty + 1 } : l));
    });
    setNotice({ text: `${product.name}, talla ${size}, en tu bolsa`, id: ++n.current });
  }, []);

  const change = useCallback((index: number, delta: number) => {
    setLines((ls) => ls.flatMap((l, k) => (k !== index ? [l] : l.qty + delta > 0 ? [{ ...l, qty: l.qty + delta }] : [])));
  }, []);

  const value = useMemo<Bag>(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const subtotal = lines.reduce((a, l) => a + l.qty * l.product.price, 0);
    return { lines, count, subtotal, open, setOpen, add, change, notice };
  }, [lines, open, add, change, notice]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBag outside BagProvider");
  return v;
}

export const FREE_SHIPPING = 1500;

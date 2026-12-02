
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { PRODUCTS } from "./products";

type CartItem = {
  id: number;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  add: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bazaarly-cart");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          const normalized = parsed
            .map((item: any) => ({
              id: Number(item.id ?? item.product?.id),
              qty: Number(item.qty),
            }))
            .filter(
              (item: CartItem) =>
                PRODUCTS.some((p) => p.id === item.id) &&
                Number.isFinite(item.qty) &&
                item.qty > 0
            );

          setItems(normalized);
        }
      }
    } catch {
      setItems([]);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem("bazaarly-cart", JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  function add(id: number, qty = 1) {
    if (!PRODUCTS.some((p) => p.id === id) || qty <= 0) return;

    setItems((prev) => {
      const found = prev.find((item) => item.id === id);

      if (found) {
        return prev.map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [...prev, { id, qty }];
    });
  }

  function setQty(id: number, qty: number) {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) =>
            item.id === id ? { ...item, qty } : item
          )
    );
  }

  function remove(id: number) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0);

  const subtotal = items.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + item.qty * (product?.price ?? 0);
  }, 0);

  return (
    <CartContext.Provider
      value={{ items, add, setQty, remove, clear, count, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

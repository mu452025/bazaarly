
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
  size?: string;
};

type CartContextType = {
  items: CartItem[];
  add: (id: number, qty?: number, size?: string) => void;
  setQty: (id: number, qty: number, size?: string) => void;
  remove: (id: number, size?: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | null>(null);

const isSameItem = (
  item: CartItem,
  id: number,
  size?: string
) => item.id === id && item.size === size;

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
              size:
                typeof item.size === "string" && item.size
                  ? item.size
                  : undefined,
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

  function add(id: number, qty = 1, size?: string) {
    if (!PRODUCTS.some((p) => p.id === id) || qty <= 0) return;

    const product = PRODUCTS.find((p) => p.id === id);

    if (product?.sizes?.length && !size) return;

    setItems((prev) => {
      const found = prev.find((item) =>
        isSameItem(item, id, size)
      );

      if (found) {
        return prev.map((item) =>
          isSameItem(item, id, size)
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [...prev, { id, qty, size }];
    });
  }

  function setQty(id: number, qty: number, size?: string) {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((item) => !isSameItem(item, id, size))
        : prev.map((item) =>
            isSameItem(item, id, size)
              ? { ...item, qty }
              : item
          )
    );
  }

  function remove(id: number, size?: string) {
    setItems((prev) =>
      prev.filter((item) => !isSameItem(item, id, size))
    );
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce(
    (sum, item) => sum + item.qty,
    0
  );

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

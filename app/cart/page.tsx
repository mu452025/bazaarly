
"use client";

import Link from "next/link";
import { PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { STORE } from "@/lib/config";

export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <main className="px-4 py-16 text-center">
        <p className="text-xl">Your cart is empty.</p>
        <Link href="/" className="btn mt-5 inline-block">
          Start shopping
        </Link>
      </main>
    );
  }

  const delivery =
    subtotal >= STORE.freeDeliveryAbove
      ? 0
      : STORE.deliveryFee;

  return (
    <main className="mx-auto max-w-xl px-4 py-5">
      <h1 className="mb-3 text-2xl font-bold">Your Cart</h1>

      <div className="space-y-3">
        {items.map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          if (!p) return null;

          return (
            <div
              key={`${i.id}-${i.size || "default"}`}
              className="card flex items-center gap-3"
            >
              <div className="grid h-16 w-16 place-items-center rounded bg-leaf text-3xl">
                {p.emoji}
              </div>

              <div className="flex-1">
                <p className="font-bold">{p.name}</p>
                <p className="text-sm">{rs(p.price)}</p>

                {i.size && (
                  <p className="mt-1 text-sm font-medium">
                    Size: {i.size}
                  </p>
                )}

                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="btn-light !px-3 !py-1"
                    onClick={() =>
                      setQty(i.id, i.qty - 1, i.size)
                    }
                  >
                    −
                  </button>

                  <span>{i.qty}</span>

                  <button
                    className="btn-light !px-3 !py-1"
                    onClick={() =>
                      setQty(i.id, i.qty + 1, i.size)
                    }
                  >
                    +
                  </button>

                  <button
                    className="ml-2 text-sm text-red-700 underline"
                    onClick={() => remove(i.id, i.size)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <p className="font-bold">
                {rs(p.price * i.qty)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="card mt-4 space-y-1">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{rs(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery</span>
          <span>{delivery ? rs(delivery) : "Free"}</span>
        </div>

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{rs(subtotal + delivery)}</span>
        </div>

        <p className="text-xs">
          Free delivery above {rs(STORE.freeDeliveryAbove)}.
        </p>
      </div>

      <Link
        href="/checkout"
        className="btn mt-4 block text-center"
      >
        Go to checkout
      </Link>
    </main>
  );
}

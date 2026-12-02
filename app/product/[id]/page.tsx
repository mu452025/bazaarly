"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const p = PRODUCTS.find((x) => x.id === Number(id));

  if (!p) {
    return (
      <main className="p-4">
        <p>Product not found.</p>
        <Link href="/" className="underline">Back to shop</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-5">
      <Link href="/" className="text-sm underline">← All products</Link>
      <div className="mt-3 grid h-52 place-items-center rounded bg-leaf text-8xl">{p.emoji}</div>
      <h1 className="mt-3 text-2xl font-bold">{p.name}</h1>
      <p className="text-sm">{p.cat}</p>
      <p className="mt-2 text-2xl font-bold">{rs(p.price)}</p>
      <p className="mt-2">{p.desc}</p>

      <div className="mt-4 flex items-center gap-3">
        <button className="btn-light" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
        <span className="w-8 text-center text-lg">{qty}</span>
        <button className="btn-light" onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button
        className="btn mt-4 w-full"
        onClick={() => {
          add(p.id, qty);
          setAdded(true);
        }}
      >
        Add to cart
      </button>
      {added && (
        <p className="mt-3 text-center">
          Added. <Link href="/cart" className="font-bold underline">View cart</Link>
        </p>
      )}
    </main>
  );
}
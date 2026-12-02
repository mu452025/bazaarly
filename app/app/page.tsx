"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function Home() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const { add } = useCart();

  const shown = PRODUCTS.filter(
    (p) =>
      (cat === "All" || p.cat === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-5xl px-4">
      <section className="my-5 rounded bg-leaf px-4 py-8 text-center">
        <h1 className="text-3xl font-bold">A Cleaner Home Starts Here</h1>
        <p className="mt-2">Home and cleaning products, delivered across Pakistan.</p>
      </section>

      <input
        className="input"
        placeholder="Search products..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded border border-brand px-3 py-2 text-xs ${
              cat === c ? "bg-brand text-white" : "bg-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="mt-6">No products found.</p>}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <div key={p.id} className="card">
            <Link href={`/product/${p.id}`}>
              <div className="grid h-24 place-items-center rounded bg-leaf text-5xl">
                {p.emoji}
              </div>
              <h3 className="mt-2 text-sm font-bold">{p.name}</h3>
              <p className="text-xs">{p.cat}</p>
            </Link>
            <p className="my-2 font-bold">{rs(p.price)}</p>
            <button className="btn w-full !py-2 text-sm" onClick={() => add(p.id)}>
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </main>
  )export { default } from "./app/page";
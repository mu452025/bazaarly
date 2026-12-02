
"use client";

import Link from "next/link";
import { useState } from "react";
import { PRODUCTS, CATEGORIES, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { add } = useCart();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      category === "All" || product.cat === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-5">
      <h1 className="text-2xl font-bold">Our Products</h1>
      <p className="mt-1 text-sm text-gray-600">
        Home and cleaning essentials for every home.
      </p>

      <input
        className="input mt-4"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded border border-brand px-3 py-2 text-xs ${
              category === item
                ? "bg-brand text-white"
                : "bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="mt-6">No products found.</p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <Link href={`/product/${product.id}`}>
              <div className="grid h-24 place-items-center rounded bg-leaf text-5xl">
                {product.emoji}
              </div>
              <h2 className="mt-2 text-sm font-bold">
                {product.name}
              </h2>
              <p className="text-xs">{product.cat}</p>
            </Link>

            <p className="my-2 font-bold">{rs(product.price)}</p>

            <button
              className="btn w-full !py-2 text-sm"
              onClick={() => add(product.id)}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}


"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { getProduct, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductPage() {
  const params = useParams();
  const id = Number(params.id);
  const product = getProduct(id);

  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);

  const { add } = useCart();

  if (!product) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link href="/products" className="btn mt-4 inline-block">
          Browse Products
        </Link>
      </main>
    );
  }

  const needsSize = Boolean(product.sizes?.length);
  const canAdd = !needsSize || Boolean(selectedSize);

  function handleAddToCart() {
    if (!canAdd) return;

    add(product.id, qty, selectedSize || undefined);
    setAdded(true);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <Link href="/products" className="text-sm font-semibold">
        ← Back to Products
      </Link>

      <div className="card mt-5 grid gap-6 p-5 sm:grid-cols-2">
        <div className="grid min-h-64 place-items-center rounded-xl bg-leaf text-8xl">
          {product.emoji}
        </div>

        <div>
          <p className="text-sm text-gray-500">
            {product.cat}
          </p>

          <h1 className="mt-2 text-2xl font-bold">
            {product.name}
          </h1>

          <p className="mt-3 text-2xl font-bold">
            {rs(product.price)}
          </p>

          <p className="mt-4 text-sm text-gray-600">
            {product.desc}
          </p>

          {needsSize && (
            <div className="mt-5">
              <label
                htmlFor="product-size"
                className="mb-2 block text-sm font-semibold"
              >
                {product.sizeLabel || "Select Size"}
              </label>

              <select
                id="product-size"
                value={selectedSize}
                onChange={(e) => {
                  setSelectedSize(e.target.value);
                  setAdded(false);
                }}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm"
              >
                <option value="">Choose your size</option>

                {product.sizes?.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <button
              className="rounded border px-4 py-2"
              onClick={() => {
                setQty(Math.max(1, qty - 1));
                setAdded(false);
              }}
            >
              −
            </button>

            <span className="font-bold">{qty}</span>

            <button
              className="rounded border px-4 py-2"
              onClick={() => {
                setQty(qty + 1);
                setAdded(false);
              }}
            >
              +
            </button>
          </div>

          <button
            className="btn mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={!canAdd}
          >
            Add to Cart
          </button>

          {!canAdd && (
            <p className="mt-2 text-sm text-red-600">
              Please select your size before adding to cart
            </p>
          )}

          {added && (
            <p className="mt-3 text-sm font-semibold text-green-700">
              Added to cart successfully!
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

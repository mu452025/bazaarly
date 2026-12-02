import Link from "next/link";
import { PRODUCTS, CATEGORIES, rs } from "@/lib/products";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <section className="rounded-2xl bg-leaf p-6">
        <p className="text-sm font-semibold">Welcome to Bazaarly</p>
        <h1 className="mt-2 text-3xl font-bold">
          Cleaning Made Simple.
        </h1>
        <p className="mt-2 text-sm">
          Home and cleaning essentials for every home.
        </p>
        <Link href="/products" className="btn mt-5 inline-block">
          Shop Now
        </Link>
      </section>

      <h2 className="mt-8 text-xl font-bold">Shop by Category</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <Link
            key={category}
            href="/products"
            className="rounded-full border border-brand px-4 py-2 text-sm"
          >
            {category}
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-bold">Popular Products</h2>
        <Link href="/products" className="text-sm font-semibold">
          View All →
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRODUCTS.slice(0, 8).map((product) => (
          <div key={product.id} className="card">
            <Link href={`/product/${product.id}`}>
              <div className="grid h-24 place-items-center rounded bg-leaf text-5xl">
                {product.emoji}
              </div>
              <h3 className="mt-2 text-sm font-bold">
                {product.name}
              </h3>
            </Link>
            <p className="mt-2 font-bold">{rs(product.price)}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
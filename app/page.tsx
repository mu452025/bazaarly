
import Link from "next/link";
import { PRODUCTS, CATEGORIES, rs } from "@/lib/products";

export default function HomePage() {
  const categoryIcons: Record<string, string> = {
    "Dishwashing Liquid": "🧽",
    "Floor Cleaner": "🧹",
    "Toilet Cleaner": "🚽",
    "Glass Cleaner": "🪟",
    "Multipurpose Cleaner": "🧴",
    "Brushes & Sponges": "🧼",
    "Laundry": "👕",
    "Household Accessories": "🏠",
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100 px-5 py-12 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-green-700">
              Your Everyday Shopping Destination
            </p>
            <h1 className="mt-4 text-5xl font-extrabold leading-tight text-green-800 sm:text-7xl">
              Bazaarly
            </h1>
            <h2 className="mt-3 text-2xl font-bold sm:text-4xl">
              Shop Smart. Live Better.
            </h2>
            <p className="mt-4 max-w-lg text-slate-600">
              Discover everyday home and cleaning essentials at great prices.
              Simple shopping, better living.
            </p>
            <Link
              href="/products"
              className="mt-7 inline-block rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-800"
            >
              Explore Products →
            </Link>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-green-800">
              <span>🚚 Easy Shopping</span>
              <span>✓ Everyday Value</span>
              <span>🇵🇰 Made for Pakistan</span>
            </div>
          </div>

          <div className="relative flex min-h-72 items-center justify-center rounded-[2rem] bg-gradient-to-br from-green-200 to-green-500 p-8 shadow-xl">
            <div className="absolute right-5 top-5 h-32 w-32 rounded-full bg-white/20" />
            <div className="relative rounded-3xl bg-white/90 p-8 text-center shadow-2xl">
              <div className="text-8xl">🛍️</div>
              <p className="mt-3 text-3xl font-extrabold text-green-800">
                Bazaarly
              </p>
              <p className="mt-1 font-semibold text-green-700">
                Better Products, Bigger Savings!
              </p>
              <div className="mt-4 flex justify-center gap-3 text-4xl">
                🧴 🧽 🧼
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">Shop by Category</h2>
          <Link href="/products" className="font-bold text-green-700">
            View All →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href="/products"
              className="flex min-h-24 items-center gap-3 rounded-2xl bg-green-50 p-4 transition hover:bg-green-100"
            >
              <span className="text-4xl">
                {categoryIcons[category] || "🛒"}
              </span>
              <span className="text-sm font-bold text-green-900">
                {category}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-green-700">
              Our Collection
            </p>
            <h2 className="mt-1 text-2xl font-extrabold">
              Popular Products
            </h2>
          </div>
          <Link href="/products" className="font-bold text-green-700">
            View All →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {PRODUCTS.slice(0, 8).map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/product/${product.id}`}>
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-green-50 to-green-100 text-7xl">
                  {product.emoji}
                </div>
                <div className="p-3">
                  <h3 className="min-h-10 text-sm font-bold">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-lg font-extrabold text-green-800">
                    {rs(product.price)}
                  </p>
                </div>
              </Link>
              <div className="px-3 pb-3">
                <Link
                  href={`/product/${product.id}`}
                  className="block rounded-full bg-green-700 py-2 text-center text-sm font-bold text-white hover:bg-green-800"
                >
                  View Product →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 mb-12 rounded-3xl bg-green-800 px-6 py-10 text-center text-white">
        <h2 className="text-3xl font-extrabold">
          Better Products, Bigger Savings!
        </h2>
        <p className="mt-3 text-green-100">
          Make everyday shopping easier with Bazaarly.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-bold text-green-800"
        >
          Start Shopping
        </Link>
      </section>
    </main>
  );
}

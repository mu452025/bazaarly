
import Link from "next/link";
import { PRODUCTS, rs } from "@/lib/products";

const categories = [
  {
    name: "Men's Clothing",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600",
    emoji: "👔"
  },
  {
    name: "Women's Clothing",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    emoji: "👗"
  },
  {
    name: "Kids' Clothing",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
    emoji: "🧒"
  },
  {
    name: "Shoes & Accessories",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    emoji: "👟"
  }
];

const men'sSubcategories = [
  "T-Shirts",
  "Shirts",
  "Jeans",
  "Pants",
  "Trousers",
  "Jackets",
  "Shorts",
  "Other"
];

const productImages: Record<number, string> = {
  55: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  56: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  57: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
  58: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  59: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  60: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
  61: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
  62: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600",
  63: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
  64: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  65: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
  66: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
};

export default function HomePage() {
  const clothingProducts = PRODUCTS.filter(
    (product) => product.department === "Clothing & Fashion"
  );

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      <section className="bg-green-800 px-4 py-12 text-white sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
          <div>
            <p className="font-semibold tracking-widest text-green-200">
              WELCOME TO BAZAARLY
            </p>

            <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">
              Shop Smart.
              <br />
              Live Better.
            </h1>

            <p className="mt-4 text-green-100">
              Discover fashion, shoes and everyday essentials at great prices.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-lg bg-white px-7 py-3 font-bold text-green-800"
            >
              Start Shopping →
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Shopping collection"
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">
            Shop by Category
          </h2>

          <Link href="/products" className="font-bold text-green-700">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?department=Clothing%20%26%20Fashion&subcategory=${encodeURIComponent(category.name)}`}
              className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-36 w-full object-cover sm:h-48"
              />

              <div className="p-3 text-center">
                <h3 className="font-bold">
                  {category.emoji} {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-9">
        <h2 className="mb-4 text-xl font-extrabold">
          Men's Clothing
        </h2>

        <div className="flex flex-wrap gap-2">
          {men'sSubcategories.map((item) => (
            <Link
              key={item}
              href={`/products?department=Clothing%20%26%20Fashion&subcategory=${encodeURIComponent(item)}`}
              className="rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-green-50"
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">
            Popular Fashion Products
          </h2>

          <Link href="/products" className="font-bold text-green-700">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {clothingProducts.slice(0, 8).map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg"
            >
              <img
                src={productImages[product.id] || ""}
                alt={product.name}
                className="h-40 w-full bg-gray-100 object-cover"
              />

              <div className="p-3">
                <h3 className="font-semibold">
                  {product.name}
                </h3>

                <p className="mt-2 text-lg font-extrabold text-green-800">
                  {rs(product.price)}
                </p>

                <p className="mt-2 text-sm font-bold text-green-700">
                  View Product →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-4 mb-10 rounded-2xl bg-green-800 px-5 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">
          Better Products, Bigger Savings!
        </h2>

        <p className="mt-3 text-green-100">
          Your everyday shopping destination.
        </p>

        <Link
          href="/products"
          className="mt-5 inline-block rounded-lg bg-white px-7 py-3 font-bold text-green-800"
        >
          Explore Products
        </Link>
      </section>

    </main>
  );
}


import Link from "next/link";
import { PRODUCTS, rs } from "@/lib/products";

const categories = [
  {
    name: "Men's Clothing",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600",
  },
  {
    name: "Women's Clothing",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    name: "Kids' Clothing",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
  },
  {
    name: "Shoes & Accessories",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

const subcategories = [
  "Pants", "Shirts", "Trousers", "Jackets",
  "T-Shirts", "Jeans", "Shorts", "Other",
];

const productImages = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
  "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600",
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
  "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      <section className="bg-green-800 px-4 py-10 text-white sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
          <div>
            <p className="font-semibold tracking-widest text-green-200">
              WELCOME TO BAZAARLY
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">
              Shop Smart.<br />Live Better.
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
              alt="Shopping fashion collection"
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-9">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">Clothing & Fashion</h2>
          <span className="text-sm font-semibold text-green-700">Explore</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/products"
              className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-36 w-full object-cover sm:h-48"
              />
              <h3 className="p-3 text-center font-bold">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8">
        <h2 className="mb-4 text-xl font-extrabold">Men's Clothing</h2>
        <div className="flex flex-wrap gap-2">
          {subcategories.map((item) => (
            <Link
              key={item}
              href="/products"
              className="rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-green-50"
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">Popular Products</h2>
          <Link href="/products" className="font-bold text-green-700">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {PRODUCTS.slice(0, 8).map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg"
            >
              <img
                src={productImages[index]}
                alt={product.name}
                className="h-40 w-full object-cover"
              />
              <div className="p-3">
                <h3 className="font-semibold">{product.name}</h3>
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

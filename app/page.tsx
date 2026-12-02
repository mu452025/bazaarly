import Link from "next/link";

const categories = [
  "Dishwashing Liquid",
  "Floor Cleaner",
  "Toilet Cleaner",
  "Glass Cleaner",
  "Multipurpose Cleaner",
  "Brushes & Sponges",
  "Laundry",
  "Household Accessories",
];

export default function Home() {
  return (
    <main style={{ background: "#f3f8f1", minHeight: "100vh" }}>
      <header
        style={{ background: "#24523e", color: "white", padding: "16px" }}
        className="flex items-center justify-between"
      >
        <h1 className="text-xl font-bold">Bazaarly</h1>
        <nav className="flex gap-4 text-sm">
          <Link href="/cart">Cart</Link>
          <Link href="/login">Login</Link>
        </nav>
      </header>

      <section className="p-6 text-center">
        <h2 style={{ color: "#24523e" }} className="text-2xl font-bold">
          A Cleaner Home Starts Here.
        </h2>
        <p className="mt-2 text-gray-600">Made for Pakistan</p>
      </section>

      <section className="grid grid-cols-2 gap-3 p-4">
        {categories.map((c) => (
          <Link
            key={c}
            href="/products"
            className="rounded border bg-white p-4 text-center"
            style={{ borderColor: "#24523e", color: "#24523e" }}
          >
            {c}
          </Link>
        ))}
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

function ProductsContent() {
  const searchParams = useSearchParams();

  const [department, setDepartment] = useState("All");
  const [category, setCategory] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [search, setSearch] = useState("");

  const { add } = useCart();

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const subcategoryParam = searchParams.get("subcategory");

    if (categoryParam) {
      setDepartment("Clothing & Fashion");
      setCategory(categoryParam);
      setSubcategory(subcategoryParam || "All");
    } else if (subcategoryParam) {
      setDepartment("Clothing & Fashion");
      setCategory("All");
      setSubcategory(subcategoryParam);
    } else {
      setDepartment("All");
      setCategory("All");
      setSubcategory("All");
    }
  }, [searchParams]);

  const departmentProducts = PRODUCTS.filter((product) => {
    return department === "All" || product.department === department;
  });

  const categories = Array.from(
    new Set(departmentProducts.map((product) => product.cat))
  );

  const categoryProducts = departmentProducts.filter((product) => {
    return category === "All" || product.cat === category;
  });

  const subcategories = Array.from(
    new Set(
      categoryProducts.map(
        (product) => product.subcategory || product.cat
      )
    )
  );

  const filteredProducts = categoryProducts.filter((product) => {
    const matchesSubcategory =
      subcategory === "All" ||
      (product.subcategory || product.cat) === subcategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSubcategory && matchesSearch;
  });

  function selectDepartment(value: string) {
    setDepartment(value);
    setCategory("All");
    setSubcategory("All");
  }

  function selectCategory(value: string) {
    setCategory(value);
    setSubcategory("All");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">Shop Products</h1>

      <p className="mt-1 text-sm text-gray-600">
        Welcome to Bazaarly. Find your everyday favourites.
      </p>

      <input
        className="input mt-5"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="mb-3 mt-6 text-lg font-bold">Departments</h2>

      <div className="flex flex-wrap gap-2">
        {["All", "Home & Cleaning", "Clothing & Fashion"].map((item) => (
          <button
            key={item}
            onClick={() => selectDepartment(item)}
            className={`rounded-full border border-brand px-4 py-2 text-sm font-semibold ${
              department === item ? "bg-brand text-white" : "bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {department === "Clothing & Fashion" && (
        <>
          <h2 className="mb-3 mt-7 text-lg font-bold">
            Clothing Categories
          </h2>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              "Men's Clothing",
              "Women's Clothing",
              "Kids' Clothing",
              "Shoes & Accessories"
            ].map((item) => (
              <button
                key={item}
                onClick={() => selectCategory(item)}
                className={`rounded-lg border p-3 text-sm font-semibold ${
                  category === item
                    ? "border-brand bg-leaf text-green-900"
                    : "bg-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </>
      )}

      <h2 className="mb-3 mt-7 text-lg font-bold">
        {department === "Clothing & Fashion"
          ? "Subcategories"
          : "Product Categories"}
      </h2>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSubcategory("All")}
          className={`rounded-full border px-4 py-2 text-sm ${
            subcategory === "All" ? "bg-brand text-white" : "bg-white"
          }`}
        >
          All
        </button>

        {subcategories.map((item) => (
          <button
            key={item}
            onClick={() => setSubcategory(item)}
            className={`rounded-full border px-4 py-2 text-sm ${
              subcategory === item ? "bg-brand text-white" : "bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {department !== "Clothing & Fashion" && (
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => selectCategory(item)}
              className={`rounded-full border px-3 py-2 text-xs ${
                category === item ? "bg-brand text-white" : "bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="mt-7 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Products</h2>
        <span className="text-sm text-gray-500">
          {filteredProducts.length} items
        </span>
      </div>

      {filteredProducts.length === 0 && (
        <p className="mt-6 text-gray-600">
          No products found. Try another category.
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <Link href={`/product/${product.id}`}>
              <div className="grid h-28 place-items-center rounded-lg bg-leaf text-5xl">
                {product.emoji}
              </div>

              <h3 className="mt-3 text-sm font-bold">{product.name}</h3>

              <p className="mt-1 text-xs text-gray-500">
                {product.subcategory || product.cat}
              </p>
            </Link>

            <p className="my-3 font-extrabold text-green-800">
              {rs(product.price)}
            </p>

            <button
              className="btn w-full !py-2 text-sm"
              onClick={() => add(product.id)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl px-4 py-10">
          Loading products...
        </main>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

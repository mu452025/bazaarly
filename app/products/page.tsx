
"use client";

import Link from "next/link";
import { useState } from "react";
import { PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductsPage() {
  const [department, setDepartment] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [search, setSearch] = useState("");
  const { add } = useCart();

  const departmentProducts = PRODUCTS.filter((product) => {
    return department === "All" || product.department === department;
  });

  const subcategories = Array.from(
    new Set(departmentProducts.map((product) => product.subcategory || product.cat))
  );

  const filteredProducts = departmentProducts.filter((product) => {
    const productSubcategory = product.subcategory || product.cat;

    const matchesSubcategory =
      subcategory === "All" || productSubcategory === subcategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesSubcategory && matchesSearch;
  });

  function changeDepartment(value: string) {
    setDepartment(value);
    setSubcategory("All");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">
        Our Products
      </h1>

      <p className="mt-1 text-sm text-gray-600">
        Shop fashion, shoes and everyday essentials at Bazaarly.
      </p>

      <input
        className="input mt-5"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="mt-6 mb-3 text-lg font-bold">
        Shop Departments
      </h2>

      <div className="flex flex-wrap gap-2">
        {[
          "All",
          "Home & Cleaning",
          "Clothing & Fashion"
        ].map((item) => (
          <button
            key={item}
            onClick={() => changeDepartment(item)}
            className={`rounded-full border border-brand px-4 py-2 text-sm font-semibold ${
              department === item
                ? "bg-brand text-white"
                : "bg-white text-gray-800"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {department === "Clothing & Fashion" && (
        <>
          <h2 className="mt-7 mb-3 text-lg font-bold">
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
                onClick={() => {
                  setDepartment("All");
                  setSearch("");
                  setSubcategory("All");
                  setDepartment("Clothing & Fashion");
                }}
                className="rounded-lg border bg-white p-3 text-sm font-semibold"
              >
                {item}
              </button>
            ))}
          </div>
        </>
      )}

      <h2 className="mt-7 mb-3 text-lg font-bold">
        {department === "All" ? "Categories" : "Subcategories"}
      </h2>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSubcategory("All")}
          className={`rounded-full border px-4 py-2 text-sm ${
            subcategory === "All"
              ? "bg-brand text-white"
              : "bg-white"
          }`}
        >
          All
        </button>

        {subcategories.map((item) => (
          <button
            key={item}
            onClick={() => setSubcategory(item)}
            className={`rounded-full border px-4 py-2 text-sm ${
              subcategory === item
                ? "bg-brand text-white"
                : "bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">
          Products
        </h2>
        <span className="text-sm text-gray-500">
          {filteredProducts.length} items
        </span>
      </div>

      {filteredProducts.length === 0 && (
        <p className="mt-6 text-gray-600">
          No products found.
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <Link href={`/product/${product.id}`}>
              <div className="grid h-28 place-items-center rounded-lg bg-leaf text-5xl">
                {product.emoji}
              </div>

              <h3 className="mt-3 text-sm font-bold">
                {product.name}
              </h3>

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

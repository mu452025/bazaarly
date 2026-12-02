"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";

export default function Header() {
  const { count } = useCart();
  const { user } = useAuth();
  return (
    <header className="border-b border-leaf2 bg-leaf px-4 py-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          BAZAARLY
        </Link>
        <nav className="flex items-center gap-4 text-sm font-semibold">
          <Link href="/">Home</Link>
          <Link href={user ? "/account" : "/login"}>
            {user ? user.name.split(" ")[0] : "Login"}
          </Link>
          <Link href="/cart" className="rounded bg-brand px-3 py-2 text-white">
            Cart ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}
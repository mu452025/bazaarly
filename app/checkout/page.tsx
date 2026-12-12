
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PRODUCTS, rs } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { STORE } from "@/lib/config";
import { saveOrder } from "@/lib/orders";

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();

  const [f, setF] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    txn: "",
  });

  const [pay, setPay] = useState("COD");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setF((cur) => ({
        ...cur,
        name: cur.name || user.name,
        phone: cur.phone || user.phone,
      }));
    }
  }, [user]);

  const set = (k: string, v: string) =>
    setF((cur) => ({ ...cur, [k]: v }));

  const delivery =
    subtotal >= STORE.freeDeliveryAbove ? 0 : STORE.deliveryFee;

  const total = subtotal + delivery;

  const acct =
    pay === "Easypaisa"
      ? STORE.easypaisa
      : pay === "JazzCash"
      ? STORE.jazzcash
      : null;

  function submit() {
    if (!f.name.trim() || !f.city.trim() || !f.address.trim()) {
      return setError("Please fill all details.");
    }

    if (!/^03\d{9}$/.test(f.phone)) {
      return setError("Phone must look like 03XXXXXXXXX.");
    }

    if (acct && !f.txn.trim()) {
      return setError("Enter your payment transaction ID.");
    }

    const id = "BZ" + Date.now().toString().slice(-6);

    saveOrder({
      id,
      date: new Date().toLocaleString(),
      name: f.name,
      phone: f.phone,
      city: f.city,
      address: f.address,
      pay,
      txn: f.txn,
      lines: items.map((i) => {
        const p = PRODUCTS.find((x) => x.id === i.id);

        return {
          name: p?.name ?? "Item",
          qty: i.qty,
          price: p?.price ?? 0,
          size: i.size,
        };
      }),
      total,
    });

    clear();
    setOrderId(id);
  }

  if (orderId) {
    return (
      <main className="px-4 py-14 text-center">
        <h1 className="text-2xl font-bold">Order placed ✅</h1>
        <p className="mt-2">
          Order number: <b>{orderId}</b>
        </p>
        <p className="mt-1">
          We will call you to confirm your order.
        </p>

        <Link
          href={user ? "/account" : "/"}
          className="btn mt-5 inline-block"
        >
          {user ? "My orders" : "Continue shopping"}
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="px-4 py-14 text-center">
        <p>Your cart is empty.</p>
        <Link href="/" className="btn mt-4 inline-block">
          Shop now
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-lg space-y-3 px-4 py-5">
      <h1 className="text-2xl font-bold">Checkout</h1>

      {!user && (
        <p className="card text-sm">
          Have an account?{" "}
          <Link href="/login" className="font-bold underline">
            Login
          </Link>{" "}
          to save your orders.
        </p>
      )}

      <input
        className="input"
        placeholder="Full name"
        value={f.name}
        onChange={(e) => set("name", e.target.value)}
      />

      <input
        className="input"
        placeholder="Phone (03XXXXXXXXX)"
        inputMode="numeric"
        value={f.phone}
        onChange={(e) => set("phone", e.target.value)}
      />

      <input
        className="input"
        placeholder="City"
        value={f.city}
        onChange={(e) => set("city", e.target.value)}
      />

      <textarea
        className="input"
        rows={3}
        placeholder="Full address"
        value={f.address}
        onChange={(e) => set("address", e.target.value)}
      />

      <div className="card space-y-2">
        <p className="font-bold">Order items</p>

        {items.map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          if (!p) return null;

          return (
            <div
              key={`${i.id}-${i.size || "default"}`}
              className="flex justify-between gap-3 border-b py-2"
            >
              <div>
                <p className="font-medium">{p.name}</p>
                {i.size && (
                  <p className="text-sm">Size: {i.size}</p>
                )}
                <p className="text-sm">Qty: {i.qty}</p>
              </div>

              <p className="font-bold">
                {rs(p.price * i.qty)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="card space-y-2">
        <p className="font-bold">Payment method</p>

        {["COD", "Easypaisa", "JazzCash"].map((m) => (
          <label key={m} className="flex items-center gap-2">
            <input
              type="radio"
              checked={pay === m}
              onChange={() => setPay(m)}
            />
            {m === "COD" ? "Cash on Delivery" : m}
          </label>
        ))}

        {acct && (
          <div className="rounded bg-leaf p-3 text-sm">
            <p>
              Send <b>{rs(total)}</b> to:
            </p>
            <p className="text-lg font-bold">{acct.number}</p>
            <p>Account name: {acct.name}</p>

            <input
              className="input mt-2"
              placeholder="Transaction ID"
              value={f.txn}
              onChange={(e) => set("txn", e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="card space-y-1">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{rs(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery</span>
          <span>{delivery ? rs(delivery) : "Free"}</span>
        </div>

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{rs(total)}</span>
        </div>
      </div>

      {error && <p className="text-red-700">{error}</p>}

      <button className="btn w-full" onClick={submit}>
        Place order
      </button>
    </main>
  );
}

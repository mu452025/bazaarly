"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { getOrders, Order } from "@/lib/orders";
import { rs } from "@/lib/products";

export default function Account() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) setOrders(getOrders().filter((o) => o.phone === user.phone));
  }, [user]);

  if (!user) {
    return (
      <main className="px-4 py-14 text-center">
        <p>Please login to see your account.</p>
        <Link href="/login" className="btn mt-4 inline-block">Login</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-5">
      <h1 className="text-2xl font-bold">Hi, {user.name}</h1>
      <p className="text-sm">{user.phone}</p>
      <button className="btn-light mt-3" onClick={logout}>Logout</button>

      <h2 className="mb-2 mt-6 text-xl font-bold">My orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="card text-sm">
            <div className="flex justify-between font-bold">
              <span>{o.id}</span>
              <span>{rs(o.total)}</span>
            </div>
            <p>{o.date} · {o.pay}</p>
            <p>{o.lines.map((l) => `${l.name} x${l.qty}`).join(", ")}</p>
            <p>{o.city}, {o.address}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
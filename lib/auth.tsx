"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type User = { name: string; phone: string };
type Stored = User & { hash: string };

type AuthCtx = {
  user: User | null;
  signup: (name: string, phone: string, pw: string) => Promise<string | null>;
  login: (phone: string, pw: string) => Promise<string | null>;
  logout: () => void;
};

async function hash(s: string) {
  if (!globalThis.crypto?.subtle) return "x" + s.split("").reverse().join("");
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const readUsers = (): Record<string, Stored> => {
  try {
    return JSON.parse(localStorage.getItem("bazaarly-users") || "{}");
  } catch {
    return {};
  }
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const s = localStorage.getItem("bazaarly-user");
      if (s) setUser(JSON.parse(s));
    } catch {}
  }, []);

  const start = (u: User) => {
    localStorage.setItem("bazaarly-user", JSON.stringify(u));
    setUser(u);
  };

  async function signup(name: string, phone: string, pw: string) {
    const all = readUsers();
    if (all[phone]) return "This number is already registered.";
    all[phone] = { name, phone, hash: await hash(pw) };
    localStorage.setItem("bazaarly-users", JSON.stringify(all));
    start({ name, phone });
    return null;
  }

  async function login(phone: string, pw: string) {
    const s = readUsers()[phone];
    if (!s || s.hash !== (await hash(pw))) return "Wrong number or password.";
    start({ name: s.name, phone });
    return null;
  }

  function logout() {
    localStorage.removeItem("bazaarly-user");
    setUser(null);
  }

  return <Ctx.Provider value={{ user, signup, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be inside AuthProvider");
  return c;
}
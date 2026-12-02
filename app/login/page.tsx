"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    if (!/^03\d{9}$/.test(phone)) return setError("Phone must look like 03XXXXXXXXX.");
    if (pw.length < 6) return setError("Password must be at least 6 characters.");
    if (mode === "signup" && !name.trim()) return setError("Enter your name.");
    const err = mode === "signup" ? await signup(name, phone, pw) : await login(phone, pw);
    if (err) return setError(err);
    router.push("/account");
  }

  return (
    <main className="mx-auto max-w-sm space-y-3 px-4 py-8">
      <h1 className="text-2xl font-bold">{mode === "login" ? "Login" : "Create account"}</h1>
      {mode === "signup" && (
        <input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
      )}
      <input className="input" placeholder="Phone (03XXXXXXXXX)" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <input className="input" type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
      {error && <p className="text-red-700">{error}</p>}
      <button className="btn w-full" onClick={submit}>
        {mode === "login" ? "Login" : "Sign up"}
      </button>
      <button
        className="w-full text-sm underline"
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setError("");
        }}
      >
        {mode === "login" ? "New here? Create an account" : "Already have an account? Login"}
      </button>
    </main>
  );
}
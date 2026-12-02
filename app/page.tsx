"use client";

import { useState } from "react";

const categories = [
  { name: "Dishwashing Liquid", icon: "🧴", desc: "Sparkling clean dishes" },
  { name: "Floor Cleaner", icon: "🫧", desc: "Fresh and clean floors" },
  { name: "Toilet Cleaner", icon: "🚽", desc: "Bathroom cleaning essentials" },
  { name: "Glass Cleaner", icon: "✨", desc: "Streak-free shine" },
  { name: "Multipurpose Cleaner", icon: "🧽", desc: "Everyday surface cleaning" },
  { name: "Brushes & Sponges", icon: "🧹", desc: "Cleaning tools and accessories" },
  { name: "Laundry Products", icon: "🧺", desc: "Care for your clothes" },
  { name: "Household Accessories", icon: "🏡", desc: "Useful home essentials" },
];

export default function Home() {
  const [selected, setSelected] = useState("All");

  const shown = selected === "All"
    ? categories
    : categories.filter((c) => c.name === selected);

  return (
    <main style={{ background: "#f3f8f1", minHeight: "100vh", color: "#214535", fontFamily: "Arial" }}>

      <header style={{ background: "white", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 27, letterSpacing: 2 }}>BAZAARLY</h1>
          <small style={{ color: "#78917e", letterSpacing: 2 }}>HOME & CLEANING</small>
        </div>
        <span style={{ fontSize: 12 }}>PAKISTAN 🇵🇰</span>
      </header>

      <section style={{ textAlign: "center", padding: "65px 20px", background: "linear-gradient(120deg,#e2f0e1,#f8fbf5)" }}>
        <p style={{ letterSpacing: 3, color: "#718b76", fontWeight: "bold" }}>A FRESHER WAY TO SHOP</p>
        <h2 style={{ fontSize: "clamp(35px,7vw,58px)", margin: "15px 0" }}>
          A Cleaner Home Starts Here.
        </h2>
        <p style={{ color: "#718579", lineHeight: 1.7 }}>
          Discover everyday home and cleaning essentials.
        </p>
        <a href="#shop" style={{ display: "inline-block", marginTop: 20, padding: "14px 25px", background: "#24523e", color: "white", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>
          Explore Categories
        </a>
      </section>

      <section id="shop" style={{ maxWidth: 1100, margin: "auto", padding: "45px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <p style={{ color: "#78917e", letterSpacing: 2 }}>THE BAZAARLY COLLECTION</p>
          <h2 style={{ fontSize: 32 }}>Home & Cleaning</h2>
          <p style={{ color: "#718579" }}>Everything your home needs.</p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 25 }}>
          <button onClick={() => setSelected("All")} style={{ padding: "10px 18px", borderRadius: 30, border: "1px solid #24523e", background: selected === "All" ? "#24523e" : "white", color: selected === "All" ? "white" : "#24523e" }}>
            All
          </button>
          {categories.map((c) => (
            <button key={c.name} onClick={() => setSelected(c.name)} style={{ padding: "10px 14px", borderRadius: 30, border: "1px solid #cbd9cc", background: selected === c.name ? "#24523e" : "white", color: selected === c.name ? "white" : "#24523e", fontSize: 12 }}>
              {c.name}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16 }}>
          {shown.map((c) => (
            <article key={c.name} style={{ background: "white", borderRadius: 16, padding: 16, border: "1px solid #e2ebe0" }}>
              <div style={{ background: "#edf5eb", height: 140, borderRadius: 12, display: "grid", placeItems: "center", fontSize: 60 }}>
                {c.icon}
              </div>
              <h3>{c.name}</h3>
              <p style={{ color: "#829187", fontSize: 13 }}>{c.desc}</p>
              <p style={{ color: "#78917e", fontSize: 11, fontWeight: "bold" }}>PRODUCTS COMING SOON</p>
            </article>
          ))}
        </div>
      </section>

      <footer style={{ background: "#214535", color: "white", textAlign: "center", padding: 30 }}>
        <h3>BAZAARLY</h3>
        <p>Made for Pakistani Homes 🇵🇰</p>
        <small>© 2026 Bazaarly</small>
      </footer>

    </main>
  );
}

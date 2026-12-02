import type { Metadata } from "next";
import "../globals.css";
import { CartProvider } from "@/lib/cart";
import { AuthProvider } from "@/lib/auth";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Bazaarly - Home & Cleaning",
  description: "Home and cleaning products in Pakistan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <Header />
            {children}
            <footer className="mt-10 bg-leaf px-4 py-8 text-center text-sm">
              <p className="font-bold">BAZAARLY</p>
              <p>Cash on Delivery · Easypaisa · JazzCash</p>
              <p>Made for Pakistani Homes 🇵🇰 · © 2026</p>
            </footer>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
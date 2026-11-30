"use client"

import "./globals.css";
import Header from "./components/header";
import Footer from "./components/footer";
import { CartProvider } from "./contexts/CartContext";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
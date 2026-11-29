import "./globals.css";
import Header from "./components/header";
import Footer from "./components/footer";
import { CartProvider } from "./contexts/CartContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
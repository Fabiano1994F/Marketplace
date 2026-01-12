import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../../contexts/CartContext";

export const metadata: Metadata = {
  title: "Meu Marketplace",
  description: "Loja virtual completa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
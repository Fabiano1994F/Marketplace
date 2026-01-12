import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from 'react-hot-toast';
import { CartProvider } from "../contexts/CartContext";
import { Footer } from "../components/layout/Footer"; 
import { Suspense } from "react"; // 1. Importe o Suspense

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meu Marketplace",
  description: "Loja virtual criada com Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <CartProvider>
          <Toaster position="bottom-right" />
          
          <div className="flex-grow">
            {/* 2. Envolva o children em Suspense */}
            <Suspense fallback={null}> 
              {children}
            </Suspense>
          </div>

          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
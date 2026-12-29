import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Alegreya_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { FavoritesProvider } from '@/context/FavoritesContext';
import { CartProvider } from "@/context/CartContext";

const bodyFont = Alegreya_Sans({
  variable: "--font-body",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

// Letra rúnica propia, generada por scripts/vikingo_fuente.py
const titleFont = localFont({
  src: "../public/fonts/runa.ttf",
  variable: "--font-title",
  adjustFontFallback: false,
});

// Nordvik requiere licencia: si el archivo existe en public/fonts reemplaza a la propia
const hasNordvik = existsSync(join(process.cwd(), "public", "fonts", "nordvik.otf"));

export const metadata: Metadata = {
  title: "DigitalArmory - Tienda Gamer & Hardware",
  description: "Equipamiento gamer, mandos, teclados, ratones, audífonos y componentes para PC al mejor precio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bodyFont.variable} ${titleFont.variable}`}>
      <body className="antialiased min-h-screen">
        {hasNordvik && (
          <style>{`@font-face{font-family:"Nordvik";src:url("/fonts/nordvik.otf") format("opentype");font-display:swap}`}</style>
        )}
        <AuthProvider>
          <FavoritesProvider><CartProvider>{children}</CartProvider></FavoritesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

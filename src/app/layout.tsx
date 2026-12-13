import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crust & Crave | Luxury Fast Food & Pizza Ecosystem",
  description:
    "Artisan stone-fired Neapolitan sourdough pizzas, gourmet double smash burgers, and loaded sides with live kitchen tracking and POS ecosystem.",
  keywords: ["pizza", "artisan pizza", "smash burger", "fast food", "pos", "kds", "crust and crave"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-background text-cream antialiased min-h-screen flex flex-col selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}

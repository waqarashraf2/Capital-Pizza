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
  metadataBase: new URL("https://capitalpiza.com"),
  alternates: {
    canonical: "/",
  },
  title: "Capital Piza | Best Pizza in Town — Adda Naya Lahore, Gojra",
  description:
    "Order fresh 450°C stone-oven artisan pizzas, crispy zinger burgers, double smash beef burgers, and cheesy fries from Capital Piza.",
  keywords: ["capital piza", "pizza", "naya lahore", "gojra", "smash burger", "fast food"],
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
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

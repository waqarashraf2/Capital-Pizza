import type { Metadata } from "next";
import { MenuPageClient } from "@/components/menu/MenuPageClient";

export const metadata: Metadata = {
  title: "Artisan Menu | Capital Piza — Adda Naya Lahore, Gojra",
  description:
    "Explore Capital Piza's full menu: 450°C stone-oven pizzas, crispy zinger burgers, double smash beef burgers, and loaded cheesy fries.",
};

export default function MenuPage() {
  return <MenuPageClient />;
}

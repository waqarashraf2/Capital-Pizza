import type { Metadata } from "next";
import HomePage from "@/app/page";

export const metadata: Metadata = {
  title: "Order Online & Checkout | Capital Piza — Fast Delivery",
  description:
    "Place your order online at Capital Piza Adda Naya Lahore, Gojra. Cash on delivery & express 20-30 min doorstep delivery.",
};

export default function OrderPage() {
  return <HomePage />;
}

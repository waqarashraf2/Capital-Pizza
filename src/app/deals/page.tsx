import type { Metadata } from "next";
import HomePage from "@/app/page";

export const metadata: Metadata = {
  title: "Family Mega Deals | Capital Piza — Save up to Rs. 850",
  description:
    "Order Capital Piza's Family Mega Deals, party combos, and value boxes with fast local delivery in Adda Naya Lahore & Gojra.",
};

export default function DealsPage() {
  return <HomePage />;
}

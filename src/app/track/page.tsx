import type { Metadata } from "next";
import { TrackPageClient } from "@/components/tracking/TrackPageClient";

export const metadata: Metadata = {
  title: "Track Your Order | Capital Piza Live Kitchen & Rider Status",
  description:
    "Track your Capital Piza order live from our stone oven to your doorstep in Adda Naya Lahore & Gojra.",
};

export default function TrackPage() {
  return <TrackPageClient />;
}

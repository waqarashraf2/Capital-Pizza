import type { Metadata } from "next";
import { AdminPageClient } from "@/components/admin/AdminPageClient";

export const metadata: Metadata = {
  title: "Admin & POS Portal | Capital Piza",
  description:
    "Capital Piza Management Portal: Live POS, Kitchen Display System (KDS), Order Management, and Inventory.",
};

export default function AdminPage() {
  return <AdminPageClient />;
}

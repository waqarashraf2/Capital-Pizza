import type { Metadata } from "next";
import { AccountPageClient } from "@/components/account/AccountPageClient";

export const metadata: Metadata = {
  title: "My Account & Private Orders | Capital Piza",
  description:
    "Sign in with your mobile number or email to securely view and track your Capital Piza orders.",
};

export default function AccountPage() {
  return <AccountPageClient />;
}

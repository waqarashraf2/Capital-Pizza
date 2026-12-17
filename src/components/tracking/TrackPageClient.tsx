"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { OrderTrackingView } from "@/components/tracking/OrderTrackingView";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { ThermalReceiptModal } from "@/components/pos/ThermalReceiptModal";

export const TrackPageClient: React.FC = () => {
  const { syncFromBackend } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    syncFromBackend();
  }, [syncFromBackend]);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <OrderTrackingView />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <AdminLoginModal />
      <ThermalReceiptModal />
    </div>
  );
};

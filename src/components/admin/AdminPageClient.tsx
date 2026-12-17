"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { AdminPortal } from "@/components/admin/AdminPortal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { ThermalReceiptModal } from "@/components/pos/ThermalReceiptModal";
import { WhatsAppSimulatorWidget } from "@/components/notifications/WhatsAppSimulatorWidget";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export const AdminPageClient: React.FC = () => {
  const {
    isAdminLoggedIn,
    setIsAdminLoginModalOpen,
    syncPublicMenu,
    syncAdminOrders,
  } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    syncPublicMenu();
  }, [syncPublicMenu]);

  useEffect(() => {
    if (!mounted || !isAdminLoggedIn) return;
    syncAdminOrders();
    const timer = setInterval(() => syncAdminOrders(), 15000);
    return () => clearInterval(timer);
  }, [mounted, isAdminLoggedIn, syncAdminOrders]);

  useEffect(() => {
    if (mounted && !isAdminLoggedIn) {
      setIsAdminLoginModalOpen(true);
    }
  }, [mounted, isAdminLoggedIn, setIsAdminLoginModalOpen]);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-surface border border-surface-border rounded-3xl p-8 shadow-card3d space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl overflow-hidden border-2 border-primary/30 shadow-md">
            <img src="/logo.jpg" alt="Capital Piza" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-black font-display text-cream">
              Capital Piza Admin & POS
            </h1>
            <p className="text-xs text-cream-dark mt-1">
              Staff authentication required to view live orders, KDS & POS.
            </p>
          </div>
          <button
            onClick={() => setIsAdminLoginModalOpen(true)}
            className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-glow flex items-center justify-center gap-2 transition"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open Staff Login</span>
          </button>
          <Link
            href="/"
            className="block text-xs font-semibold text-cream-dark hover:text-primary transition"
          >
            ← Back to Storefront
          </Link>
        </div>
        <AdminLoginModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminPortal />
      <ThermalReceiptModal />
      <WhatsAppSimulatorWidget />
    </div>
  );
};

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingBag,
  Sparkles,
  MapPin,
  ChevronDown,
  Bike,
  ShieldCheck,
  Phone,
  Flame,
  User,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { RESTAURANT_INFO } from "@/data/menu";

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    viewMode,
    setViewMode,
    setIsCartDrawerOpen,
    getCartTotal,
    getCartItemCount,
    deliveryDetails,
    setDeliveryDetails,
    isAdminLoggedIn,
    setIsAdminLoginModalOpen,
    customerUser,
  } = useStore();

  const [showLocationBox, setShowLocationBox] = useState(false);

  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
      setViewMode("admin");
      if (pathname !== "/") router.push("/");
    } else {
      setIsAdminLoginModalOpen(true);
    }
  };

  const goHomeSection = (sectionId?: string) => {
    setViewMode("storefront");
    if (pathname !== "/") {
      router.push(sectionId ? `/#${sectionId}` : "/");
      return;
    }
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goTrack = () => {
    setViewMode("tracking");
    if (pathname !== "/") router.push("/");
  };

  const itemCount = getCartItemCount();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Executive Espresso Top Utility Bar */}
      <div className="bg-[#1E1714] text-[#FFF8F1] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-[10px] flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open Now
            </span>
            <MapPin className="w-3.5 h-3.5 text-[#F4A261] flex-shrink-0 hidden sm:block" />
            <span className="truncate text-[#FFF8F1]/85 font-medium">
              {RESTAURANT_INFO.location}
            </span>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="text-[#F4A261] hover:text-white font-bold flex items-center gap-1.5 transition"
            >
              <Phone className="w-3 h-3" />
              <span>{RESTAURANT_INFO.phoneFormatted}</span>
            </a>

            <span className="h-3.5 w-px bg-white/15 hidden sm:inline-block" />

            <Link
              href="/admin"
              className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-primary text-[#FFF8F1] text-[10px] font-bold flex items-center gap-1 transition"
            >
              <ShieldCheck className="w-3 h-3 text-[#F4A261]" />
              <span>{isAdminLoggedIn ? "Admin Panel" : "Staff Login"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Translucent Glass Navigation Bar */}
      <div className="bg-white/92 backdrop-blur-xl border-b border-surface-border shadow-[0_12px_32px_-20px_rgba(30,23,20,0.28)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[74px] gap-4">
            {/* Brand Lockup */}
            <Link
              href="/"
              onClick={() => setViewMode("storefront")}
              className="flex items-center gap-3 group select-none flex-shrink-0"
            >
              <div className="w-11 h-11 rounded-2xl overflow-hidden ring-2 ring-primary/25 shadow-md group-hover:scale-105 transition-transform bg-[#1E1714]">
                <img
                  src="/logo.jpg"
                  alt="Capital Piza"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="leading-none">
                <div className="font-black text-xl sm:text-2xl font-display tracking-tight text-cream flex items-center gap-1">
                  <span>CAPITAL</span>
                  <span className="text-primary">PIZA</span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-cream-dark font-bold mt-0.5">
                  Adda Naya Lahore • Gojra
                </p>
              </div>
            </Link>

            {/* Centered Segmented Pill Navigation */}
            <nav className="hidden md:flex items-center p-1 rounded-full bg-surface-light/90 border border-surface-border shadow-inner whitespace-nowrap">
              <Link
                href="/menu"
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  pathname?.startsWith("/menu")
                    ? "bg-white text-primary shadow-sm"
                    : "text-cream-dark hover:text-cream"
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Artisan Menu</span>
              </Link>

              <Link
                href="/deals"
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  pathname?.startsWith("/deals")
                    ? "bg-white text-primary shadow-sm"
                    : "text-cream-dark hover:text-cream hover:bg-white/60"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-crust-gold" />
                <span>Family Deals</span>
              </Link>

              <Link
                href="/track"
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  pathname?.startsWith("/track")
                    ? "bg-white text-primary shadow-sm"
                    : "text-cream-dark hover:text-cream"
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                <span>Track Order</span>
              </Link>

              <Link
                href="/account"
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  pathname?.startsWith("/account")
                    ? "bg-white text-primary shadow-sm"
                    : "text-cream-dark hover:text-cream"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>{customerUser ? customerUser.name.split(" ")[0] : "Account"}</span>
              </Link>
            </nav>

            {/* Right Actions: Location Pill + 3D Cart CTA */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              {/* Editable Location Pill */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setShowLocationBox(!showLocationBox)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-light/80 hover:bg-surface-light border border-surface-border text-cream text-xs font-semibold transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="max-w-[130px] truncate">
                    {deliveryDetails.area || "Set Your Gaon"}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-cream-dark" />
                </button>

                {showLocationBox && (
                  <div className="absolute right-0 mt-2.5 w-64 bg-white border border-surface-border rounded-2xl shadow-card3d p-3 z-50 space-y-2">
                    <div className="text-[10px] uppercase tracking-wider text-cream-dark font-bold">
                      Your Delivery Village / Area
                    </div>
                    <input
                      type="text"
                      placeholder="Type your gaon / chak..."
                      value={deliveryDetails.area}
                      onChange={(e) => setDeliveryDetails({ area: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-surface-light/60 border border-surface-border rounded-xl text-cream focus:outline-none focus:border-primary"
                    />
                    <button
                      onClick={() => setShowLocationBox(false)}
                      className="w-full py-1.5 rounded-xl bg-[#1E1714] text-white text-xs font-bold hover:bg-primary transition"
                    >
                      Save Location
                    </button>
                  </div>
                )}
              </div>

              {/* Elevated Cart Button */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-[#C81E2C] hover:brightness-110 text-white font-bold text-xs shadow-glow transition active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline font-display tracking-wide">
                  {itemCount > 0 ? `Rs. ${getCartTotal()}` : "Cart"}
                </span>
                {itemCount > 0 && (
                  <span className="min-w-[20px] h-5 px-1 rounded-full bg-white text-primary text-[11px] font-black flex items-center justify-center shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Clean Mobile Navigation Bar */}
          <div className="md:hidden flex items-center justify-between gap-2 pb-2.5 pt-1 text-xs text-center">
            <Link
              href="/menu"
              className={`flex-1 py-1.5 rounded-full font-bold transition ${
                pathname?.startsWith("/menu")
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-light text-cream-dark"
              }`}
            >
              Menu
            </Link>
            <Link
              href="/track"
              className={`flex-1 py-1.5 rounded-full font-bold transition ${
                pathname?.startsWith("/track")
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-light text-cream-dark"
              }`}
            >
              Track
            </Link>
            <Link
              href="/account"
              className={`flex-1 py-1.5 rounded-full font-bold transition ${
                pathname?.startsWith("/account")
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-light text-cream-dark"
              }`}
            >
              {customerUser ? customerUser.name.split(" ")[0] : "Account"}
            </Link>
            <Link
              href="/admin"
              className="flex-1 py-1.5 rounded-full bg-[#1E1714] text-[#FFF8F1] font-bold"
            >
              {isAdminLoggedIn ? "Admin" : "Staff"}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

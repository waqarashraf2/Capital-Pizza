"use client";

import React, { useState } from "react";
import {
  Pizza,
  ShoppingBag,
  Sparkles,
  MapPin,
  ChevronDown,
  Bike,
  ShieldCheck,
  UserCheck,
  Phone
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { RESTAURANT_INFO, DELIVERY_AREAS } from "@/data/menu";

export const Navbar: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    cart,
    setIsCartDrawerOpen,
    getCartTotal,
    getCartItemCount,
    deliveryDetails,
    setDeliveryDetails,
    isAdminLoggedIn,
    setIsAdminLoginModalOpen,
  } = useStore();

  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
      setViewMode("admin");
    } else {
      setIsAdminLoginModalOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-surface-border shadow-[0_8px_30px_-18px_rgba(122,62,20,0.35)]">
      {/* Top Location & Hotline Bar */}
      <div className="bg-primary/10 border-b border-primary/20 py-1.5 px-4 text-center text-[11px] text-cream flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-1.5 truncate">
          <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <span className="font-semibold text-crust">Outlet:</span>
          <span className="truncate">{RESTAURANT_INFO.location}</span>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <a
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="text-accent-green font-bold hover:underline flex items-center gap-1"
          >
            <Phone className="w-3 h-3" />
            <span>{RESTAURANT_INFO.phoneFormatted}</span>
          </a>

          {/* Admin Login Button on Top Bar */}
          <button
            onClick={handleAdminClick}
            className="px-2.5 py-0.5 rounded-lg bg-surface border border-surface-border text-cream-dark hover:text-white hover:border-primary text-[10px] font-bold flex items-center gap-1 transition"
          >
            <ShieldCheck className="w-3 h-3 text-primary" />
            <span>{isAdminLoggedIn ? "Admin Dashboard" : "Staff Login"}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <div
            onClick={() => setViewMode("storefront")}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-primary/40 shadow-glow group-hover:scale-105 transition-transform bg-black">
              <img
                src="/logo.jpg"
                alt="Capital Piza"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-extrabold text-xl sm:text-2xl font-display tracking-tight text-cream flex items-center gap-1.5">
                <span>CAPITAL</span>
                <span className="text-primary">PIZZA</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-crust font-semibold -mt-1">
                Adda Naya Lahore • Gojra
              </p>
            </div>
          </div>

          {/* Customer Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-cream-dark whitespace-nowrap">
            <button
              onClick={() => setViewMode("storefront")}
              className={`hover:text-cream transition ${viewMode === "storefront" ? "text-primary font-black" : ""}`}
            >
              Artisan Menu
            </button>
            <button
              onClick={() => {
                setViewMode("storefront");
                setTimeout(() => {
                  window.scrollTo({ top: 450, behavior: "smooth" });
                }, 100);
              }}
              className="hover:text-cream transition flex items-center gap-1 text-crust"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Family Deals
            </button>
            <button
              onClick={() => setViewMode("tracking")}
              className={`hover:text-cream transition flex items-center gap-1 ${
                viewMode === "tracking" ? "text-primary font-black" : ""
              }`}
            >
              <Bike className="w-3.5 h-3.5" />
              Track Order
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Delivery Area Selector Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-surface-border text-cream text-xs hover:border-crust transition"
              >
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span className="font-medium max-w-[130px] truncate">
                  {deliveryDetails.area || "Naya Lahore"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-cream-dark" />
              </button>

              {showLocationDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-surface border border-surface-border rounded-2xl shadow-2xl p-2 z-50 space-y-1">
                  <div className="text-[10px] uppercase tracking-wider text-cream-dark px-2 py-1 font-bold">
                    Select Your Delivery Area:
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1">
                    {DELIVERY_AREAS.map((area) => (
                      <button
                        key={area}
                        onClick={() => {
                          setDeliveryDetails({ area });
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                          deliveryDetails.area === area
                            ? "bg-primary text-white font-bold"
                            : "text-cream hover:bg-surface-light"
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-glow transition active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-display">
                {getCartItemCount() > 0 ? `Rs. ${getCartTotal()}` : "Cart"}
              </span>
              {getCartItemCount() > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-primary text-[11px] font-black flex items-center justify-center">
                  {getCartItemCount()}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Strip */}
        <div className="md:hidden flex items-center justify-between py-2 border-t border-surface-border/50 text-xs">
          <button
            onClick={() => setViewMode("storefront")}
            className={`px-3 py-1 rounded-lg ${viewMode === "storefront" ? "bg-primary text-white font-bold" : "text-cream-dark"}`}
          >
            Menu
          </button>
          <button
            onClick={() => setViewMode("tracking")}
            className={`px-3 py-1 rounded-lg ${viewMode === "tracking" ? "bg-primary text-white font-bold" : "text-cream-dark"}`}
          >
            Track Order
          </button>
          <button
            onClick={handleAdminClick}
            className="px-3 py-1 rounded-lg text-crust font-bold"
          >
            {isAdminLoggedIn ? "Admin Panel" : "Staff Login"}
          </button>
        </div>
      </div>
    </header>
  );
};

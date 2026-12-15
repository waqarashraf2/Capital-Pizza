"use client";

import React from "react";
import { Pizza, Phone, MapPin, Mail, Instagram, Facebook, Heart, ShieldCheck } from "lucide-react";
import { useStore, AdminTab } from "@/store/useStore";
import { RESTAURANT_INFO } from "@/data/menu";

export const Footer: React.FC = () => {
  const { setViewMode, isAdminLoggedIn, setIsAdminLoginModalOpen, setActiveAdminTab } = useStore();

  const handleAdminNavigate = (tab: AdminTab) => {
    if (isAdminLoggedIn) {
      setActiveAdminTab(tab);
      setViewMode("admin");
    } else {
      setIsAdminLoginModalOpen(true);
    }
  };

  return (
    <footer className="bg-surface-light border-t border-surface-border text-cream-dark py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl overflow-hidden border border-primary/40 shadow-glow bg-black">
                <img
                  src="/logo.jpg"
                  alt="Capital Piza"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-extrabold text-xl font-display text-cream">
                CAPITAL <span className="text-primary">PIZZA</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              Main Adda Naya Lahore, Jhang Road near Gojra, Punjab. Stone-baked fresh artisan pizzas, crunchy zinger burgers, and loaded cheesy fries delivered hot to your doorstep.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="w-8 h-8 rounded-full bg-surface border border-surface-border flex items-center justify-center text-cream hover:text-primary cursor-pointer transition">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-full bg-surface border border-surface-border flex items-center justify-center text-cream hover:text-primary cursor-pointer transition">
                <Facebook className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-cream text-xs uppercase tracking-wider">Storefront</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setViewMode("storefront")} className="hover:text-white transition">
                  Artisan Menu
                </button>
              </li>
              <li>
                <button onClick={() => setViewMode("tracking")} className="hover:text-white transition">
                  Track Live Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAdminNavigate("overview")}
                  className="hover:text-white transition text-crust font-semibold flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Staff / Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-3">
            <h4 className="font-bold text-cream text-xs uppercase tracking-wider">Kitchen Timings</h4>
            <ul className="space-y-2 text-xs">
              <li>Mon – Thu: 12:00 PM – 01:00 AM</li>
              <li>Fri – Sun: 12:00 PM – 02:00 AM</li>
              <li className="text-accent-green font-bold pt-1">⚡ Stone Oven Always Hot</li>
              <li className="text-crust font-semibold">Delivery Time: 20-30 Mins</li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-cream text-xs uppercase tracking-wider">Naya Lahore Outlet</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Main Adda Naya Lahore, Jhang Road, Near Gojra, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-crust flex-shrink-0" />
                <span className="font-bold text-cream">{RESTAURANT_INFO.phoneFormatted}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cream-dark flex-shrink-0" />
                <span>info@capitalpizza.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between text-xs text-cream-dark gap-3">
          <div>
            © {new Date().getFullYear()} Capital Pizza (Naya Lahore, Gojra). All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            Engineered with <Heart className="w-3.5 h-3.5 text-primary fill-primary mx-1" /> for Capital Pizza
          </div>
        </div>
      </div>
    </footer>
  );
};

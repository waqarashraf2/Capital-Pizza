"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Flame,
  Clock,
  Award,
  Pizza,
  MapPin
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { PRODUCTS, COMBOS, RESTAURANT_INFO } from "@/data/menu";

export const HeroSection: React.FC = () => {
  const { openCustomizer, openComboBuilder } = useStore();

  return (
    <section className="relative overflow-hidden pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-surface-border">
      {/* Background Decorative Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-primary/20 via-crust/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Brand + Location Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-light/90 border border-white/10 shadow-lg backdrop-blur-md">
              <img
                src="/logo.jpg"
                alt="Capital Piza Logo"
                className="w-6 h-6 rounded-full object-cover border border-primary/40"
              />
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-bold text-cream">
                Main Adda Naya Lahore, Jhang Road near Gojra
              </span>
              <Sparkles className="w-3.5 h-3.5 text-crust" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-cream leading-[1.08]">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary via-crust to-[#FFB703] bg-clip-text text-transparent">
                Capital Pizza
              </span>{" "}
              — Fresh Stone-Oven Perfection.
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base text-cream-dark max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Serving Adda Naya Lahore, Gojra, and surrounding areas with 100% fresh dough artisan pizzas, crispy zinger burgers, double smash beef burgers, and cheesy fries.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => openCustomizer(PRODUCTS[0])}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-black font-display text-sm shadow-glow flex items-center gap-2 transition active:scale-95 group"
              >
                <Pizza className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                <span>Customize Your Own Pizza</span>
              </button>

              <button
                onClick={() => openComboBuilder(COMBOS[0])}
                className="px-7 py-4 rounded-2xl bg-surface hover:bg-surface-light border border-surface-border text-cream font-bold text-sm shadow flex items-center gap-2 transition active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-crust" />
                <span>Family Mega Deals (Save Rs. 850)</span>
              </button>
            </div>

            {/* Fast Stats Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-surface-border/70 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-xl sm:text-2xl font-black font-display text-cream flex items-center justify-center lg:justify-start gap-1">
                  <Clock className="w-4 h-4 text-crust" />
                  20-30m
                </div>
                <div className="text-[11px] text-cream-dark">Fast Local Delivery</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black font-display text-cream flex items-center justify-center lg:justify-start gap-1">
                  <Flame className="w-4 h-4 text-primary" />
                  800°F
                </div>
                <div className="text-[11px] text-cream-dark">Stone Oven Baking</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black font-display text-cream flex items-center justify-center lg:justify-start gap-1">
                  <Award className="w-4 h-4 text-accent-green" />
                  100% Halal
                </div>
                <div className="text-[11px] text-cream-dark">Fresh Daily Meat & Cheese</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-crust/20 animate-spin-slow pointer-events-none" />

            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 1.5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 group lg:hidden"
            >
              <div className="relative w-64 h-64 sm:w-84 sm:h-84 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-luxury border-2 border-surface-border">
                <img
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop"
                  alt="Capital Pizza Naya Lahore"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-primary text-white font-bold uppercase tracking-wider">
                    Most Ordered in Naya Lahore
                  </span>
                  <div className="font-bold text-cream text-base mt-1">
                    Capital Pizza Royal Supreme
                  </div>
                  <div className="text-xs text-crust font-semibold">
                    Loaded Chicken Tikka, Fajita & Mozzarella Cheese Pull
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -left-4 sm:-left-8 bg-surface/90 backdrop-blur-md p-3 rounded-2xl border border-surface-border shadow-2xl flex items-center gap-2.5 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-accent-green/20 text-accent-green flex items-center justify-center font-bold">
                  📍
                </div>
                <div>
                  <div className="text-xs font-bold text-cream">Adda Naya Lahore</div>
                  <div className="text-[10px] text-cream-dark">Jhang Road Outlet</div>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 bg-surface/90 backdrop-blur-md p-3 rounded-2xl border border-surface-border shadow-2xl flex items-center gap-2.5 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">
                  🛵
                </div>
                <div>
                  <div className="text-xs font-bold text-cream">Doorstep Express Delivery</div>
                  <div className="text-[10px] text-cream-dark">Direct to your house</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CategoryId } from "@/types";
import { Sparkles, Flame } from "lucide-react";

interface MorphingDishPreviewProps {
  selectedCategory: CategoryId | "all";
}

const CATEGORY_VISUALS: Record<
  string,
  {
    title: string;
    subtitle: string;
    image: string;
    badge: string;
    glow: string;
  }
> = {
  all: {
    title: "Signature Stone-Oven Pizza",
    subtitle: "48-hour fermented dough & 100% real mozzarella",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85",
    badge: "🍕 All-Time Favourite",
    glow: "from-red-500/30 to-amber-500/20",
  },
  pizzas: {
    title: "Artisan Pizzas",
    subtitle: "Blistered crust baked at 450°C",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=85",
    badge: "🔥 Stone-Oven Baked",
    glow: "from-orange-500/30 to-red-600/20",
  },
  burgers: {
    title: "Crispy Zinger & Smash Burgers",
    subtitle: "Juicy double-patty & crunchy golden fillet",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85",
    badge: "🍔 Gourmet Burgers",
    glow: "from-amber-500/30 to-yellow-600/20",
  },
  sides: {
    title: "Loaded Cheesy Fries & Sides",
    subtitle: "Crispy golden fries drenched in signature cheese sauce",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
    badge: "🍟 Crispy Sides",
    glow: "from-yellow-500/30 to-orange-500/20",
  },
  drinks: {
    title: "Chilled Beverages & Shakes",
    subtitle: "Ice-cold drinks to pair with your meal",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85",
    badge: "🥤 Ice Cold",
    glow: "from-cyan-500/30 to-blue-600/20",
  },
  combos: {
    title: "Family Mega Deals",
    subtitle: "Save up to Rs. 850 on complete feast boxes",
    image:
      "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=700&q=85",
    badge: "🎉 Best Value",
    glow: "from-emerald-500/30 to-teal-600/20",
  },
};

export const MorphingDishPreview: React.FC<MorphingDishPreviewProps> = ({
  selectedCategory,
}) => {
  const current = CATEGORY_VISUALS[selectedCategory] || CATEGORY_VISUALS.all;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-surface border border-surface-border p-5 sm:p-6 shadow-2xl">
      <div
        className={`pointer-events-none absolute -right-10 -top-10 w-64 h-64 rounded-full bg-gradient-to-br ${current.glow} blur-3xl transition-colors duration-500`}
      />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left Text */}
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-light border border-surface-border text-xs font-bold text-primary">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{current.badge}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + "-text"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-xl sm:text-2xl font-black font-display text-cream">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-cream-dark mt-0.5">
                {current.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Morphing Rotating Dish */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex-shrink-0 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-surface-border animate-[spin_25s_linear_infinite]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + "-img"}
              initial={{ opacity: 0, scale: 0.65, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.65, rotate: 90 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-primary/50 shadow-[0_10px_35px_rgba(239,68,68,0.3)]"
            >
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
            <Flame className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

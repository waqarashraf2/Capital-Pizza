"use client";

import React from "react";
import {
  Pizza,
  Beef,
  UtensilsCrossed,
  Sparkles,
  Cake,
  GlassWater,
  Flame
} from "lucide-react";
import { CATEGORIES } from "@/data/menu";
import { CategoryId } from "@/types";

interface CategoryBarProps {
  selectedCategory: CategoryId | "all";
  onSelectCategory: (id: CategoryId | "all") => void;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Pizza,
  Beef,
  UtensilsCrossed,
  Sparkles,
  Cake,
  GlassWater,
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="py-6 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-2.5 min-w-max">
        {/* All Items Button */}
        <button
          onClick={() => onSelectCategory("all")}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-sm ${
            selectedCategory === "all"
              ? "bg-gradient-to-r from-primary to-[#D62839] text-white shadow-glow"
              : "bg-surface hover:bg-surface-light border border-surface-border text-cream-dark hover:text-cream"
          }`}
        >
          <Flame className="w-4 h-4" />
          <span>Full Menu (All)</span>
        </button>

        {/* Categories */}
        {CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.icon] || Pizza;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-sm relative ${
                isSelected
                  ? "bg-gradient-to-r from-primary to-[#D62839] text-white shadow-glow"
                  : "bg-surface hover:bg-surface-light border border-surface-border text-cream-dark hover:text-cream"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
              {cat.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-primary/20 text-primary border border-primary/30"
                  }`}
                >
                  {cat.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

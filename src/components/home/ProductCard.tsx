"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Flame,
  Clock,
  Plus,
  SlidersHorizontal,
  XCircle,
  Award
} from "lucide-react";
import { triggerConfetti } from "@/utils/confetti";
import { useStore } from "@/store/useStore";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openCustomizer, addToCart } = useStore();

  const handleQuickAdd = () => {
    if (!product.inStock) return;

    if (product.categoryId === "pizzas") {
      openCustomizer(product);
    } else {
      addToCart(product, 1);
      triggerConfetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.85 },
        colors: ["#E63946", "#F4A261"],
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group rounded-3xl bg-surface border border-surface-border hover:border-crust/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-card3d hover:shadow-lift hover:-translate-y-1.5 relative ${
        !product.inStock ? "opacity-70" : ""
      }`}
    >
      {/* Top Image Container */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-surface-light">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />

        {/* Badges Cluster */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isChefSpecial && (
            <span className="px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-extrabold uppercase tracking-wider shadow flex items-center gap-1">
              <Award className="w-3 h-3" /> Chef Choice
            </span>
          )}
          {product.isPopular && !product.isChefSpecial && (
            <span className="px-2.5 py-1 rounded-full bg-crust text-black text-[10px] font-extrabold uppercase tracking-wider shadow flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Trending
            </span>
          )}
        </div>

        {/* Dietary / Time Tag */}
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2 py-1 rounded-full bg-white/85 backdrop-blur-md text-cream shadow-sm text-[10px] font-semibold flex items-center gap-1 border border-surface-border">
            <Clock className="w-3 h-3 text-crust" />
            {product.preparationTimeMins}m
          </span>
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20">
            <span className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-glow">
              <XCircle className="w-4 h-4" /> Temporarily Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Body Information */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold font-display text-cream text-base group-hover:text-crust transition-colors line-clamp-1">
              {product.name}
            </h3>
          </div>

          <p className="text-xs text-cream-dark line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {product.calories && (
            <div className="text-[11px] text-cream-dark/80 flex items-center gap-1 pt-1">
              <Flame className="w-3 h-3 text-crust" />
              <span>{product.calories} kcal</span>
            </div>
          )}
        </div>

        {/* Footer Price & Buttons */}
        <div className="pt-3 border-t border-surface-border/70 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-cream-dark">Starting from</div>
            <div className="text-xl font-black font-display text-cream">
              Rs. {product.basePrice}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {product.isCustomizable ? (
              <Link
                href={`/product/${product.id}`}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition active:scale-95"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Order & Customize</span>
              </Link>
            ) : (
              <button
                disabled={!product.inStock}
                onClick={handleQuickAdd}
                className="p-2.5 rounded-xl bg-surface-light hover:bg-primary text-cream hover:text-white disabled:opacity-40 border border-surface-border hover:border-primary text-xs font-bold shadow transition active:scale-95 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

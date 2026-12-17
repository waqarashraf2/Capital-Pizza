"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useStore } from "@/store/useStore";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { PizzaCustomizerModal } from "@/components/customizer/PizzaCustomizerModal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { ArrowLeft, Flame, ShoppingBag, Sparkles, Clock, Award } from "lucide-react";

interface ProductDetailClientProps {
  product: Product;
}

export const ProductDetailClient: React.FC<ProductDetailClientProps> = ({
  product,
}) => {
  const { addToCart, openCustomizer, setIsCartDrawerOpen } = useStore();
  const [added, setAdded] = useState(false);

  const handleQuickOrder = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 lg:py-16">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-xs font-bold text-cream-dark hover:text-primary transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Full Menu</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Product Image */}
          <div className="md:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-surface-border bg-surface shadow-card3d aspect-square max-h-[440px] w-full">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                {product.categoryId}
              </div>
            </div>
          </div>

          {/* Right: SEO Content & Order Actions */}
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-600 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Freshly Baked at Adda Naya Lahore, Gojra</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-display text-cream leading-tight">
              {product.name}
            </h1>

            <p className="text-sm sm:text-base text-cream-dark leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl sm:text-4xl font-black font-display text-primary">
                Rs. {product.basePrice}
              </span>
              <span className="text-xs text-cream-dark">
                • 100% Halal • Fresh Stone-Oven Baked
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={handleQuickOrder}
                className="flex-1 sm:flex-none px-7 py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white font-black text-sm shadow-glow flex items-center justify-center gap-2 transition active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? "Added to Cart!" : "Order Now"}</span>
              </button>

              {product.categoryId === "pizzas" && (
                <button
                  onClick={() => openCustomizer(product)}
                  className="flex-1 sm:flex-none px-7 py-4 rounded-2xl bg-surface hover:bg-surface-light border border-surface-border text-cream font-bold text-sm flex items-center justify-center gap-2 transition active:scale-95"
                >
                  <Flame className="w-4 h-4 text-amber-600" />
                  <span>Customize Size & Crust</span>
                </button>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-surface-border">
              <div>
                <div className="text-sm font-black text-cream flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>20-30 Min</span>
                </div>
                <div className="text-[11px] text-cream-dark">Express Delivery</div>
              </div>
              <div>
                <div className="text-sm font-black text-cream flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-primary" />
                  <span>450°C Oven</span>
                </div>
                <div className="text-[11px] text-cream-dark">Stone-Baked Fresh</div>
              </div>
              <div>
                <div className="text-sm font-black text-cream flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>100% Halal</span>
                </div>
                <div className="text-[11px] text-cream-dark">Pure Mozzarella</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <PizzaCustomizerModal />
      <AdminLoginModal />
    </div>
  );
};

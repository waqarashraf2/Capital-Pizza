"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CategoryBar } from "@/components/home/CategoryBar";
import { ProductCard } from "@/components/home/ProductCard";
import { DealsSection } from "@/components/home/DealsSection";
import { PizzaCustomizerModal } from "@/components/customizer/PizzaCustomizerModal";
import { ComboBuilderModal } from "@/components/deals/ComboBuilderModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { AiAssistantWidget } from "@/components/ai/AiAssistantWidget";
import { CategoryId } from "@/types";
import { Flame } from "lucide-react";

export const MenuPageClient: React.FC = () => {
  const { products, syncFromBackend } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [dietaryFilter, setDietaryFilter] = useState<string>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    syncFromBackend();
  }, [syncFromBackend]);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.categoryId === selectedCategory;
    const matchesDietary =
      dietaryFilter === "all" ||
      (dietaryFilter === "veg" && product.dietary === "veg") ||
      (dietaryFilter === "spicy" && product.dietary === "spicy");
    return matchesCategory && matchesDietary;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black font-display text-cream flex items-center gap-2">
              <Flame className="w-7 h-7 text-primary" />
              <span>Capital Piza Full Menu</span>
            </h1>
            <p className="text-xs sm:text-sm text-cream-dark mt-1">
              Live stone-oven menu synced directly from our kitchen ({filteredProducts.length} items)
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-surface p-1 rounded-xl border border-surface-border self-start sm:self-auto">
            {["all", "spicy", "veg"].map((d) => (
              <button
                key={d}
                onClick={() => setDietaryFilter(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                  dietaryFilter === d
                    ? "bg-primary text-white font-bold"
                    : "text-cream-dark hover:text-cream"
                }`}
              >
                {d === "all" ? "All" : d === "spicy" ? "🌶️ Spicy" : "🥬 Veg"}
              </button>
            ))}
          </div>
        </div>

        <CategoryBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <DealsSection />
      </main>
      <Footer />
      <PizzaCustomizerModal />
      <ComboBuilderModal />
      <CartDrawer />
      <CheckoutModal />
      <AdminLoginModal />
      <AiAssistantWidget />
    </div>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { FlyingPizzaJourney } from "@/components/home/FlyingPizzaJourney";
import { ExplodedCraftSection } from "@/components/home/ExplodedCraftSection";
import { BurgerScrollStory } from "@/components/home/BurgerScrollStory";
import { MorphingDishPreview } from "@/components/home/MorphingDishPreview";
import { CategoryBar } from "@/components/home/CategoryBar";
import { ProductCard } from "@/components/home/ProductCard";
import { DealsSection } from "@/components/home/DealsSection";
import { PizzaCustomizerModal } from "@/components/customizer/PizzaCustomizerModal";
import { ComboBuilderModal } from "@/components/deals/ComboBuilderModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { OrderTrackingView } from "@/components/tracking/OrderTrackingView";
import { AdminPortal } from "@/components/admin/AdminPortal";
import { AdminLoginModal } from "@/components/admin/AdminLoginModal";
import { ThermalReceiptModal } from "@/components/pos/ThermalReceiptModal";
import { WhatsAppSimulatorWidget } from "@/components/notifications/WhatsAppSimulatorWidget";
import { AiAssistantWidget } from "@/components/ai/AiAssistantWidget";
import { CategoryId } from "@/types";
import { Flame, Sparkles } from "lucide-react";

export default function HomePage() {
  const { viewMode, products, syncFromBackend } = useStore();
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

  // If Admin Portal mode is active, show the full Admin Dashboard Layout
  if (viewMode === "admin") {
    return (
      <div className="min-h-screen bg-background">
        <AdminPortal />
        <ThermalReceiptModal />
        <WhatsAppSimulatorWidget />
      </div>
    );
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
      {/* Customer Header */}
      <Navbar />

      {/* Customer Main Views */}
      <main className="flex-1">
        {viewMode === "storefront" && (
          <div>
            {/* Continuous Scroll-Linked Flying Pizza Journey (Hero -> Story) */}
            <FlyingPizzaJourney
              onOrderClick={() => {
                document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* Main Menu Catalog Section (Right below Hero/Story for Easy Ordering!) */}
            <section id="menu-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
              {/* Category Filter Pills */}
              <CategoryBar
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              {/* Morphing Category Dish Showcase */}
              <MorphingDishPreview selectedCategory={selectedCategory} />

              {/* Deals Showcase */}
              {(selectedCategory === "all" || selectedCategory === "combos") && (
                <DealsSection />
              )}

              {/* Menu Header & Filters */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black font-display text-cream flex items-center gap-2">
                    <Flame className="w-6 h-6 text-primary" />
                    <span>
                      {selectedCategory === "all"
                        ? "Capital Pizza Fresh Menu"
                        : selectedCategory.toUpperCase()}
                    </span>
                  </h2>
                  <p className="text-xs text-cream-dark mt-0.5">
                    Fresh stone-oven dough baked at Adda Naya Lahore outlet ({filteredProducts.length} items)
                  </p>
                </div>

                {/* Dietary Filter Buttons */}
                <div className="flex items-center gap-1.5 bg-surface p-1 rounded-xl border border-surface-border">
                  <button
                    onClick={() => setDietaryFilter("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      dietaryFilter === "all"
                        ? "bg-surface-light text-cream font-bold"
                        : "text-cream-dark hover:text-cream"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setDietaryFilter("spicy")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      dietaryFilter === "spicy"
                        ? "bg-primary/20 text-primary font-bold border border-primary/30"
                        : "text-cream-dark hover:text-cream"
                    }`}
                  >
                    🌶️ Spicy Tikka
                  </button>
                  <button
                    onClick={() => setDietaryFilter("veg")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      dietaryFilter === "veg"
                        ? "bg-accent-green/20 text-accent-green font-bold border border-accent-green/30"
                        : "text-cream-dark hover:text-cream"
                    }`}
                  >
                    🌱 Veg & Cheese
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>

            {/* Exploded-Layers Craft Architecture */}
            <ExplodedCraftSection
              onOrderClick={() => {
                document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* Cinematic Smash Burger Scroll Story (At the very bottom!) */}
            <BurgerScrollStory
              onOrderBurgers={() => {
                setSelectedCategory("burgers");
                document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        )}

        {/* Live Order Tracking Page */}
        {viewMode === "tracking" && <OrderTrackingView />}
      </main>

      {/* Customer Footer */}
      <Footer />

      {/* Interactive Global Modals & Drawers */}
      <PizzaCustomizerModal />
      <ComboBuilderModal />
      <CartDrawer />
      <CheckoutModal />
      <ThermalReceiptModal />
      <WhatsAppSimulatorWidget />
      <AiAssistantWidget />
      <AdminLoginModal />
    </div>
  );
}

"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Flame,
  Sparkles,
  Check,
  Plus,
  Minus,
  Info,
  Layers,
  ChefHat,
  Heart
} from "lucide-react";
import { triggerConfetti } from "@/utils/confetti";
import { useStore } from "@/store/useStore";
import {
  SIZE_OPTIONS,
  CRUST_OPTIONS,
  SAUCE_OPTIONS,
  CHEESE_OPTIONS,
  TOPPING_OPTIONS,
} from "@/data/menu";
import {
  PizzaSize,
  CrustTypeId,
  SauceTypeId,
  CheeseLevelId,
  SelectedTopping,
  PizzaCustomization,
} from "@/types";

export const PizzaCustomizerModal: React.FC = () => {
  const {
    isCustomizerOpen,
    closeCustomizer,
    customizerProduct,
    addToCart,
    ingredients,
  } = useStore();

  const [size, setSize] = useState<PizzaSize>("medium");
  const [crust, setCrust] = useState<CrustTypeId>("pan");
  const [sauce, setSauce] = useState<SauceTypeId>("classic_marinara");
  const [cheese, setCheese] = useState<CheeseLevelId>("regular");
  const [toppings, setToppings] = useState<SelectedTopping[]>([
    { toppingId: "fresh_basil", portion: "single" },
  ]);
  const [activeTab, setActiveTab] = useState<"size" | "crust" | "sauce" | "toppings">("size");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [toppingFilter, setToppingFilter] = useState<"all" | "meat" | "veg">("all");

  // Reset or preset customizer when product changes
  useEffect(() => {
    if (customizerProduct) {
      if (customizerProduct.id === "pepperoni-feast") {
        setToppings([
          { toppingId: "pepperoni", portion: "double" },
          { toppingId: "fresh_basil", portion: "single" },
        ]);
        setCrust("cheese_stuffed");
      } else if (customizerProduct.id === "bbq-smoky-chicken") {
        setToppings([
          { toppingId: "bbq_chicken", portion: "single" },
          { toppingId: "bacon_crisps", portion: "single" },
          { toppingId: "caramelized_onions", portion: "single" },
        ]);
        setSauce("smoky_bbq");
      } else if (customizerProduct.id === "truffle-mushroom") {
        setToppings([
          { toppingId: "mushrooms", portion: "double" },
          { toppingId: "fresh_basil", portion: "single" },
        ]);
        setSauce("white_truffle");
      } else {
        setToppings([{ toppingId: "fresh_basil", portion: "single" }]);
        setSauce("classic_marinara");
      }
    }
  }, [customizerProduct]);

  // Live Price Calculation
  const calculatedPrice = useMemo(() => {
    const selectedSizeObj = SIZE_OPTIONS.find((s) => s.id === size) || SIZE_OPTIONS[1];
    const selectedCrustObj = CRUST_OPTIONS.find((c) => c.id === crust) || CRUST_OPTIONS[0];
    const selectedCheeseObj = CHEESE_OPTIONS.find((c) => c.id === cheese) || CHEESE_OPTIONS[1];

    let base = (customizerProduct?.basePrice || 14.99) * selectedSizeObj.priceMultiplier;
    base += selectedCrustObj.extraPrice;
    base += selectedCheeseObj.extraPrice;

    toppings.forEach((t) => {
      const topOpt = TOPPING_OPTIONS.find((opt) => opt.id === t.toppingId);
      if (topOpt) {
        base += topOpt.pricePerPortion * (t.portion === "double" ? 1.8 : 1.0);
      }
    });

    return Number(base.toFixed(2));
  }, [size, crust, sauce, cheese, toppings, customizerProduct]);

  // Live Calories Calculation
  const calculatedCalories = useMemo(() => {
    const selectedCheeseObj = CHEESE_OPTIONS.find((c) => c.id === cheese) || CHEESE_OPTIONS[1];
    let cal = (customizerProduct?.calories || 800) + selectedCheeseObj.calories;
    toppings.forEach((t) => {
      const topOpt = TOPPING_OPTIONS.find((opt) => opt.id === t.toppingId);
      if (topOpt) {
        cal += topOpt.calories * (t.portion === "double" ? 2 : 1);
      }
    });
    return Math.round(cal);
  }, [cheese, toppings, customizerProduct]);

  const handleToppingToggle = (toppingId: string) => {
    const existing = toppings.find((t) => t.toppingId === toppingId);
    if (!existing) {
      setToppings([...toppings, { toppingId, portion: "single" }]);
    } else if (existing.portion === "single") {
      setToppings(
        toppings.map((t) => (t.toppingId === toppingId ? { ...t, portion: "double" } : t))
      );
    } else {
      setToppings(toppings.filter((t) => t.toppingId !== toppingId));
    }
  };

  const handleAddToCart = () => {
    if (!customizerProduct) return;

    const customization: PizzaCustomization = {
      size,
      crust,
      sauce,
      cheese,
      toppings,
      specialInstructions: specialInstructions.trim() || undefined,
      calculatedPrice,
      calculatedCalories,
    };

    addToCart(customizerProduct, 1, customization);

    // Confetti micro-interaction
    triggerConfetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#E63946", "#F4A261", "#FFB703"],
    });

    closeCustomizer();
  };

  if (!isCustomizerOpen || !customizerProduct) return null;

  const currentSauce = SAUCE_OPTIONS.find((s) => s.id === sauce);
  const currentCrust = CRUST_OPTIONS.find((c) => c.id === crust);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#1E1714]/45 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl bg-surface border border-surface-border rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-cream">
                  Master Pizza Studio: {customizerProduct.name}
                </h2>
                <p className="text-xs text-cream-dark">
                  Tailor your crust, sauces, cheeses, and artisanal toppings
                </p>
              </div>
            </div>
            <button
              onClick={closeCustomizer}
              className="p-2 rounded-xl text-cream-dark hover:text-white hover:bg-surface-light transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
            {/* Left Column: Interactive Pizza Visual Stage */}
            <div className="lg:col-span-5 p-6 flex flex-col items-center justify-center bg-gradient-to-b from-surface/50 to-background border-b lg:border-b-0 lg:border-r border-surface-border relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,162,97,0.08),transparent_70%)] pointer-events-none" />

              {/* Pizza Visual Canvas Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
                {/* Outer Crust Visual Layer */}
                <motion.div
                  animate={{
                    scale: size === "small" ? 0.8 : size === "medium" ? 0.92 : size === "large" ? 1.0 : 1.1,
                    rotate: [0, 1, 0, -1, 0],
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className={`relative w-full h-full rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 ${
                    crust === "royal_crown"
                      ? "p-4 bg-gradient-to-tr from-[#944414] via-[#D97706] to-[#F59E0B] border-4 border-amber-300/40 shadow-gold"
                      : crust === "cheese_stuffed"
                      ? "p-3 bg-gradient-to-tr from-[#854D0E] via-[#B45309] to-[#FBBF24] border-2 border-yellow-200/30"
                      : "p-3 bg-gradient-to-tr from-[#78350F] via-[#92400E] to-[#B45309]"
                  }`}
                >
                  {/* Real High-Res Pizza Visual + Live Topping Overlays */}
                  <div className="w-full h-full rounded-full relative overflow-hidden shadow-inner">
                    <img
                      src={
                        customizerProduct?.image ||
                        "/pizza-hero.png"
                      }
                      alt={customizerProduct?.name || "Custom Pizza"}
                      className="w-full h-full object-cover rounded-full"
                    />
                    {/* Subtle Cheese/Sauce Glow */}
                    <div
                      className="absolute inset-0 rounded-full pointer-events-none mix-blend-soft-light transition-colors duration-500"
                      style={{
                        backgroundColor: currentSauce?.color || "#E63946",
                        opacity: cheese === "extra" || cheese === "double_burst" ? 0.25 : 0.12,
                      }}
                    />
                    {/* Live Active Toppings Pill */}
                    {toppings.length > 0 && (
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/90 border border-surface-border backdrop-blur-md text-[10px] font-bold text-cream whitespace-nowrap shadow-lg">
                        +{toppings.length} Topping{toppings.length > 1 ? "s" : ""} Added
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Pizza Summary Indicators */}
              <div className="mt-6 w-full flex items-center justify-around bg-surface-light/60 backdrop-blur border border-surface-border/80 rounded-xl p-3 text-center">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-cream-dark">Diameter</div>
                  <div className="text-sm font-bold text-cream">
                    {SIZE_OPTIONS.find((s) => s.id === size)?.inches}&quot; (
                    {SIZE_OPTIONS.find((s) => s.id === size)?.slices} Slices)
                  </div>
                </div>
                <div className="h-6 w-px bg-surface-border" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-cream-dark">Energy</div>
                  <div className="text-sm font-bold text-crust">{calculatedCalories} kcal</div>
                </div>
                <div className="h-6 w-px bg-surface-border" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-cream-dark">Toppings</div>
                  <div className="text-sm font-bold text-primary">{toppings.length} Active</div>
                </div>
              </div>
            </div>

            {/* Right Column: Customization Controls */}
            <div className="lg:col-span-7 p-6 flex flex-col">
              {/* Category Tab Bar */}
              <div className="flex gap-2 p-1 bg-surface rounded-xl border border-surface-border mb-6">
                {[
                  { id: "size", label: "1. Size" },
                  { id: "crust", label: "2. Crust" },
                  { id: "sauce", label: "3. Sauce & Cheese" },
                  { id: "toppings", label: "4. Toppings Matrix" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-primary text-white shadow-glow"
                        : "text-cream-dark hover:text-white hover:bg-surface-light"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Size Selector */}
              {activeTab === "size" && (
                <div className="space-y-4">
                  <div className="text-xs uppercase tracking-wider font-semibold text-crust">
                    Choose Your Perfect Size
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {SIZE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSize(opt.id)}
                        className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
                          size === opt.id
                            ? "bg-primary/10 border-primary shadow-glow"
                            : "bg-surface border-surface-border hover:border-cream-dark/40"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-bold text-cream text-base">{opt.name}</div>
                            <div className="text-xs text-cream-dark">
                              {opt.inches}&quot; • {opt.slices} Slices • {opt.serves}
                            </div>
                          </div>
                          {size === opt.id && (
                            <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Crust Selector */}
              {activeTab === "crust" && (
                <div className="space-y-4">
                  <div className="text-xs uppercase tracking-wider font-semibold text-crust">
                    Select Artisan Crust Formulation
                  </div>
                  <div className="space-y-2.5">
                    {CRUST_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setCrust(opt.id)}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                          crust === opt.id
                            ? "bg-primary/10 border-primary shadow-glow"
                            : "bg-surface border-surface-border hover:border-cream-dark/40"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-cream">{opt.name}</span>
                            {opt.badge && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-crust/20 text-crust border border-crust/30">
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-cream-dark mt-0.5">{opt.description}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-sm text-cream">
                            {opt.extraPrice > 0 ? `+Rs. ${opt.extraPrice}` : "Free"}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Sauce & Cheese */}
              {activeTab === "sauce" && (
                <div className="space-y-6">
                  {/* Sauce Selector */}
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-crust mb-3">
                      Artisan Base Sauce
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {SAUCE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setSauce(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            sauce === opt.id
                              ? "bg-primary/10 border-primary shadow-glow"
                              : "bg-surface border-surface-border hover:border-cream-dark/40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-surface-border"
                              style={{ backgroundColor: opt.color }}
                            />
                            <span className="font-semibold text-cream text-xs">{opt.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cheese Level */}
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-crust mb-3">
                      Cheese Density & Blends
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {CHEESE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setCheese(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            cheese === opt.id
                              ? "bg-primary/10 border-primary shadow-glow"
                              : "bg-surface border-surface-border hover:border-cream-dark/40"
                          }`}
                        >
                          <div className="font-semibold text-cream text-xs">{opt.name}</div>
                          <div className="text-[11px] text-cream-dark mt-1 flex justify-between">
                            <span>{opt.calories} cal</span>
                            <span className="text-primary font-bold">
                              {opt.extraPrice > 0 ? `+$${opt.extraPrice.toFixed(2)}` : "Included"}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Toppings Matrix */}
              {activeTab === "toppings" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs uppercase tracking-wider font-semibold text-crust">
                      Gourmet Toppings Matrix (Tap to toggle Single / Double / Off)
                    </div>
                    <div className="flex gap-1">
                      {(["all", "meat", "veg"] as const).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setToppingFilter(filter)}
                          className={`px-2.5 py-1 text-[11px] rounded-lg uppercase tracking-wider transition ${
                            toppingFilter === filter
                              ? "bg-surface-light text-white font-bold"
                              : "text-cream-dark hover:text-white"
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                    {TOPPING_OPTIONS.filter(
                      (opt) => toppingFilter === "all" || opt.category === toppingFilter
                    ).map((opt) => {
                      const selected = toppings.find((t) => t.toppingId === opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleToppingToggle(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                            selected
                              ? selected.portion === "double"
                                ? "bg-primary/20 border-primary text-white"
                                : "bg-surface-light border-crust text-white"
                              : "bg-surface border-surface-border text-cream-dark hover:border-surface-border"
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-cream text-xs flex items-center gap-1.5">
                              {opt.name}
                              {opt.isPopular && (
                                <Sparkles className="w-3 h-3 text-crust" />
                              )}
                            </div>
                            <div className="text-[10px] text-cream-dark">
                              +Rs. {opt.pricePerPortion} • {opt.calories} cal
                            </div>
                          </div>

                          <div>
                            {selected ? (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                  selected.portion === "double"
                                    ? "bg-primary text-white"
                                    : "bg-crust/20 text-crust"
                                }`}
                              >
                                {selected.portion === "double" ? "Double" : "Single"}
                              </span>
                            ) : (
                              <Plus className="w-4 h-4 text-cream-dark" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Special Instructions */}
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Special instructions (e.g. well done crust, extra spicy tikka)..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-surface border border-surface-border rounded-xl text-cream placeholder:text-cream-dark/50 focus:outline-none focus:border-primary"
                />
              </div>

              {/* Bottom Sticky Action Bar */}
              <div className="mt-auto pt-5 border-t border-surface-border flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-cream-dark">Total Price</div>
                  <div className="text-2xl font-black font-display text-cream">
                    Rs. {calculatedPrice}
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-bold font-display shadow-glow flex items-center justify-center gap-2 transition active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4" />
                  Add Custom Creation to Cart (Rs. {calculatedPrice})
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

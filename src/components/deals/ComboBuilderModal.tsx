"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Check, ChevronRight, Gift } from "lucide-react";
import { triggerConfetti } from "@/utils/confetti";
import { useStore } from "@/store/useStore";
import { PRODUCTS } from "@/data/menu";
import { SelectedComboSlot, Product } from "@/types";

export const ComboBuilderModal: React.FC = () => {
  const { isComboOpen, closeComboBuilder, activeCombo, addToCart } = useStore();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});

  // Initialize or reset selections when modal opens
  React.useEffect(() => {
    if (activeCombo) {
      const initial: Record<string, string> = {};
      activeCombo.slots.forEach((slot) => {
        if (slot.defaultProductId) {
          initial[slot.id] = slot.defaultProductId;
        } else {
          const match = PRODUCTS.find((p) => p.categoryId === slot.category);
          if (match) initial[slot.id] = match.id;
        }
      });
      setSelections(initial);
      setCurrentStepIndex(0);
    }
  }, [activeCombo]);

  if (!isComboOpen || !activeCombo) return null;

  const currentSlot = activeCombo.slots[currentStepIndex];
  const availableOptionsForSlot = PRODUCTS.filter((p) => p.categoryId === currentSlot?.category && p.inStock);

  const isAllSelected = activeCombo.slots.every((slot) => !!selections[slot.id]);

  const handleSelectProduct = (slotId: string, productId: string) => {
    setSelections({ ...selections, [slotId]: productId });
    if (currentStepIndex < activeCombo.slots.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleAddComboToCart = () => {
    const comboSlotsFormatted: SelectedComboSlot[] = Object.entries(selections).map(
      ([slotId, productId]) => ({
        slotId,
        productId,
      })
    );

    // Create a virtual Product wrapper for the combo deal
    const comboProduct: Product = {
      id: activeCombo.id,
      name: activeCombo.name,
      slug: activeCombo.id,
      categoryId: "combos",
      description: activeCombo.description,
      basePrice: activeCombo.price,
      image: activeCombo.image,
      inStock: true,
      preparationTimeMins: 20,
    };

    addToCart(comboProduct, 1, undefined, comboSlotsFormatted);

    triggerConfetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#E63946", "#F4A261", "#FFB703"],
    });

    closeComboBuilder();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1E1714]/45 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-surface border border-surface-border rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-crust">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold font-display text-cream">
                    {activeCombo.name}
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-bold">
                    {activeCombo.badge}
                  </span>
                </div>
                <p className="text-xs text-cream-dark">{activeCombo.description}</p>
              </div>
            </div>
            <button
              onClick={closeComboBuilder}
              className="p-2 rounded-xl text-cream-dark hover:text-white hover:bg-surface-light transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Progress Bar */}
          <div className="flex border-b border-surface-border bg-surface/40 p-2 overflow-x-auto">
            {activeCombo.slots.map((slot, idx) => {
              const isSelected = !!selections[slot.id];
              const isCurrent = idx === currentStepIndex;
              return (
                <button
                  key={slot.id}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`flex-1 min-w-[120px] py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between gap-1 transition ${
                    isCurrent
                      ? "bg-primary text-white shadow-glow"
                      : isSelected
                      ? "bg-surface-light text-cream hover:bg-surface-border"
                      : "text-cream-dark hover:text-white"
                  }`}
                >
                  <span className="truncate">{slot.title}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-crust flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Step Body */}
          <div className="p-6 overflow-y-auto flex-1">
            <div className="text-sm font-bold text-cream mb-4 flex items-center justify-between">
              <span>Step {currentStepIndex + 1}: Select {currentSlot?.title}</span>
              <span className="text-xs text-cream-dark">
                {availableOptionsForSlot.length} options available
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableOptionsForSlot.map((product) => {
                const isSelected = selections[currentSlot?.id] === product.id;
                return (
                  <button
                    key={product.id}
                    onClick={() => handleSelectProduct(currentSlot.id, product.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 ${
                      isSelected
                        ? "bg-primary/15 border-primary shadow-glow ring-1 ring-primary"
                        : "bg-surface border-surface-border hover:border-cream-dark/40"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-cream text-xs truncate">
                        {product.name}
                      </div>
                      <div className="text-[11px] text-cream-dark line-clamp-2 mt-0.5">
                        {product.description}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="p-5 border-t border-surface-border bg-surface/80 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-cream-dark flex items-center gap-2">
                <span className="line-through">Rs. {activeCombo.originalPrice}</span>
                <span className="text-crust font-bold">Deal Price</span>
              </div>
              <div className="text-2xl font-black font-display text-cream">
                Rs. {activeCombo.price}
              </div>
            </div>

            <div className="flex gap-3">
              {currentStepIndex < activeCombo.slots.length - 1 ? (
                <button
                  onClick={() => setCurrentStepIndex(currentStepIndex + 1)}
                  className="py-3 px-5 rounded-xl bg-surface-light hover:bg-surface-border text-cream font-bold text-xs flex items-center gap-1.5 transition"
                >
                  Next Item <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  disabled={!isAllSelected}
                  onClick={handleAddComboToCart}
                  className={`py-3.5 px-6 rounded-xl font-bold font-display text-sm flex items-center gap-2 transition ${
                    isAllSelected
                      ? "bg-gradient-to-r from-primary to-[#D62839] text-white shadow-glow hover:brightness-110 active:scale-[0.98]"
                      : "bg-surface-border text-cream-dark cursor-not-allowed"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Add Complete Combo Deal (Rs. {activeCombo.price})
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

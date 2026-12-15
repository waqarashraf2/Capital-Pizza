"use client";

import React from "react";
import { Sparkles, Gift, ArrowRight, Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import { COMBOS } from "@/data/menu";

export const DealsSection: React.FC = () => {
  const { openComboBuilder } = useStore();

  return (
    <section className="py-12 border-b border-surface-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-crust mb-1">
            <Gift className="w-4 h-4" />
            Curated Bundles & Combos
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-cream">
            Mega Crave Deals
          </h2>
        </div>
        <p className="text-xs text-cream-dark max-w-sm">
          Save up to 35% with complete feast bundles curated for family gatherings and game nights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COMBOS.map((combo) => (
          <div
            key={combo.id}
            className="rounded-3xl bg-gradient-to-tr from-surface via-surface-light to-surface border border-surface-border p-6 shadow-card3d hover:shadow-lift hover:-translate-y-1 flex flex-col sm:flex-row gap-6 items-center group hover:border-crust/50 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-crust/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative w-full sm:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0 shadow">
              <img
                src={combo.image}
                alt={combo.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 left-2">
                <span className="px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-extrabold uppercase tracking-wider shadow-glow">
                  {combo.badge}
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between h-full space-y-4 text-center sm:text-left">
              <div>
                <h3 className="font-bold font-display text-cream text-lg group-hover:text-crust transition-colors">
                  {combo.name}
                </h3>
                <p className="text-xs text-cream-dark mt-1 leading-relaxed">
                  {combo.description}
                </p>

                <div className="mt-3 space-y-1">
                  {combo.slots.map((slot) => (
                    <div key={slot.id} className="text-[11px] text-cream-muted flex items-center justify-center sm:justify-start gap-1.5">
                      <Check className="w-3 h-3 text-crust flex-shrink-0" />
                      <span>{slot.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-surface-border/60">
                <div className="whitespace-nowrap">
                  <div className="text-[10px] text-cream-dark line-through">
                    Rs. {combo.originalPrice}
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-display text-cream">
                    Rs. {combo.price}
                  </div>
                </div>

                <button
                  onClick={() => openComboBuilder(combo)}
                  className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-primary to-[#D62839] hover:from-primary-hover hover:to-primary text-white font-bold text-xs shadow-glow flex items-center gap-1.5 transition active:scale-95 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Customize Bundle
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

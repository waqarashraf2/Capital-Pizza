"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Sparkles, Flame, Layers, ShoppingBag } from "lucide-react";

interface ExplodedCraftSectionProps {
  onOrderClick?: () => void;
}

const PIZZA_LAYERS = [
  {
    id: "toppings",
    label: "01. Smoky Pepperoni & Fresh Basil",
    sub: "Hand-placed halal pepperoni, cherry tomatoes & garden basil",
    color: "from-red-600/90 to-rose-700/90",
    border: "border-red-400/40",
    emoji: "🍕",
  },
  {
    id: "cheese",
    label: "02. 100% Pure Mozzarella Pull",
    sub: "Double-layered creamy mozzarella that melts at 450°C",
    color: "from-amber-300/90 to-yellow-400/90 text-black",
    border: "border-yellow-200/60",
    emoji: "🧀",
  },
  {
    id: "sauce",
    label: "03. Slow-Simmered Capital Sauce",
    sub: "Vine-ripened tomatoes, roasted garlic & imported oregano",
    color: "from-red-700/90 to-orange-700/90",
    border: "border-orange-400/40",
    emoji: "🍅",
  },
  {
    id: "dough",
    label: "04. 48-Hour Fermented Stone-Oven Crust",
    sub: "Crispy blistered edges, airy & light artisan base",
    color: "from-amber-700/90 to-amber-900/90",
    border: "border-amber-500/40",
    emoji: "🌾",
  },
];

const BURGER_LAYERS = [
  {
    id: "bun-top",
    label: "01. Toasted Brioche Crown",
    sub: "Butter-toasted golden sesame bun, soft & pillowy",
    color: "from-amber-500/90 to-orange-600/90",
    border: "border-amber-300/50",
    emoji: "🍔",
  },
  {
    id: "sauce-veg",
    label: "02. Caramelized Onions & Capital Sauce",
    sub: "Smoky house-special sauce with crisp iceberg & tomatoes",
    color: "from-red-600/90 to-rose-700/90",
    border: "border-red-400/40",
    emoji: "🧅",
  },
  {
    id: "patty-cheese",
    label: "03. Double Smash Beef & Cheddar",
    sub: "2x seared juicy halal patties with melted aged cheddar",
    color: "from-amber-700/90 to-yellow-700/90",
    border: "border-yellow-400/40",
    emoji: "🥩",
  },
  {
    id: "bun-bottom",
    label: "04. Grilled Brioche Base",
    sub: "Lightly charred to hold every drop of juicy flavour",
    color: "from-amber-800/90 to-amber-950/90",
    border: "border-amber-600/40",
    emoji: "✨",
  },
];

export const ExplodedCraftSection: React.FC<ExplodedCraftSectionProps> = ({
  onOrderClick,
}) => {
  const [mode, setMode] = useState<"pizza" | "burger">("pizza");
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Layers start exploded apart, then assemble cleanly in the middle, then gently separate
  const spread = useTransform(smooth, [0.1, 0.45, 0.7, 0.95], [1, 0.15, 0.15, 0.9]);

  const y0 = useTransform(spread, (s) => -s * 110);
  const y1 = useTransform(spread, (s) => -s * 36);
  const y2 = useTransform(spread, (s) => s * 36);
  const y3 = useTransform(spread, (s) => s * 110);
  const yTransforms = [y0, y1, y2, y3];

  const layers = mode === "pizza" ? PIZZA_LAYERS : BURGER_LAYERS;

  return (
    <section
      ref={sectionRef}
      className="relative bg-background border-b border-surface-border py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle Editorial Split-Band Background */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface-light to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Bar: Title + Pizza/Burger Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Exploded Craft Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-cream tracking-tight">
              Har Layer Mein <span className="text-primary">Perfection</span>
            </h2>
            <p className="text-sm sm:text-base text-cream-dark mt-2 max-w-xl">
              Scroll karein aur dekhein kaise hamare signature {mode === "pizza" ? "pizza" : "smash burger"} ke har layer ko alag-alag craft karke assemble kiya jata hai.
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-surface border border-surface-border shadow-card3d self-start md:self-auto">
            <button
              onClick={() => setMode("pizza")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                mode === "pizza"
                  ? "bg-primary text-white shadow-lg"
                  : "text-cream-dark hover:text-cream"
              }`}
            >
              🍕 Signature Pizza
            </button>
            <button
              onClick={() => setMode("burger")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                mode === "burger"
                  ? "bg-primary text-white shadow-lg"
                  : "text-cream-dark hover:text-cream"
              }`}
            >
              🍔 Double Smash Burger
            </button>
          </div>
        </div>

        {/* Exploded Stack Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Exploded Layers */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center py-12 min-h-[420px] relative">
            <div className="relative w-full max-w-md flex flex-col items-center justify-center gap-3">
              {layers.map((layer, index) => (
                <motion.div
                  key={mode + "-" + layer.id}
                  style={{ y: yTransforms[index] }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`w-full px-6 py-4 rounded-[28px] bg-gradient-to-r ${layer.color} ${layer.color.includes("text-") ? "" : "text-white"} border ${layer.border} shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_18px_36px_-14px_rgba(122,62,20,0.45)] flex items-center justify-between gap-4`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl select-none">{layer.emoji}</span>
                    <div>
                      <div className="text-sm sm:text-base font-black font-display tracking-tight">
                        {layer.label}
                      </div>
                      <div className="text-[11px] sm:text-xs opacity-85">
                        {layer.sub}
                      </div>
                    </div>
                  </div>
                  <Flame className="w-4 h-4 opacity-60 flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Callout & Quick Order */}
          <div className="lg:col-span-5 space-y-6 bg-surface/90 border border-surface-border rounded-3xl p-7 sm:p-9 shadow-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600">
              <Sparkles className="w-4 h-4" />
              <span>Made Fresh To Order</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-cream leading-tight">
              {mode === "pizza"
                ? "450°C Stone-Oven Baked, Zero Shortcuts."
                : "Double Seared, Crispy Edges, Melted Cheddar."}
            </h3>
            <p className="text-sm text-cream-dark leading-relaxed">
              {mode === "pizza"
                ? "Adda Naya Lahore mein pehli baar authentic 48-hour fermented dough aur 100% pure mozzarella ke saath."
                : "Fresh daily halal beef & crispy zinger fillets, har order par live grill par tayyar kiye jate hain."}
            </p>
            {onOrderClick && (
              <button
                onClick={onOrderClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white font-black text-sm shadow-glow transition active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order {mode === "pizza" ? "Pizza" : "Burger"} Now</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Flame, Sparkles, ChefHat, Clock, ArrowDown, ShoppingBag } from "lucide-react";

interface ScrollPizzaStoryProps {
  onOrderClick?: () => void;
}

const STORY_STEPS = [
  {
    step: "01",
    badge: "Artisan Foundation",
    title: "48-Hour Fermented Dough",
    description:
      "Har pizza ki shuruat hoti hai hamare signature hand-stretched dough se — jo 48 ghante slow-ferment hota hai taake crust bahar se crispy aur andar se bilkul airy aur soft rahe.",
    highlight: "100% Fresh Daily • Zero Frozen Base",
    icon: ChefHat,
    color: "from-amber-500/20 to-orange-600/10",
    accent: "text-amber-600",
  },
  {
    step: "02",
    badge: "Rich & Creamy",
    title: "Signature Sauce & Real Mozzarella",
    description:
      "Slow-simmered Italian-style tomato sauce, fresh herbs, aur 100% pure mozzarella cheese ki thick layer jo har bite mein melt ho jati hai.",
    highlight: "Imported Herbs • Pure Dairy Mozzarella",
    icon: Sparkles,
    color: "from-red-500/20 to-rose-600/10",
    accent: "text-red-600",
  },
  {
    step: "03",
    badge: "450°C Stone Oven",
    title: "Blistered Perfection in 90 Seconds",
    description:
      "Hamare blazing-hot stone oven mein 450°C par bake kiya jata hai, jisse smoky char, bubbling cheese aur authentic Capital Piza aroma milta hai.",
    highlight: "Wood-Fired Style • Piping Hot",
    icon: Flame,
    color: "from-orange-500/20 to-red-600/10",
    accent: "text-orange-600",
  },
  {
    step: "04",
    badge: "Straight to Your Door",
    title: "Hot, Fresh & One-Click Away",
    description:
      "Box khulte hi garam bhaap aur fresh aroma. Apna favourite flavour chunein ya khud customize karein — sirf ek click mein order ready!",
    highlight: "15–25 Min Express Delivery",
    icon: Clock,
    color: "from-emerald-500/20 to-teal-600/10",
    accent: "text-emerald-600",
  },
];

export const ScrollPizzaStory: React.FC<ScrollPizzaStoryProps> = ({ onOrderClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Pizza travels down, rotates, and scales dynamically as user scrolls
  const pizzaY = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [-20, 40, 10, 30]);
  const pizzaRotate = useTransform(smoothProgress, [0, 1], [0, 220]);
  const pizzaScale = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0.92, 1.06, 1.0, 1.08, 0.96]);

  // Floating ingredients parallax
  const basilY = useTransform(smoothProgress, [0, 1], [-60, 140]);
  const basilRotate = useTransform(smoothProgress, [0, 1], [-15, 90]);
  const chiliY = useTransform(smoothProgress, [0, 1], [80, -120]);
  const chiliRotate = useTransform(smoothProgress, [0, 1], [20, -110]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.35, 0.75, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative bg-background border-y border-surface-border py-16 lg:py-24 overflow-x-clip"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Capital Piza Craft</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl sm:text-5xl font-black font-display text-cream tracking-tight"
          >
            Har Slice Ki Ek <span className="text-primary">Kahani</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-cream-dark mt-3"
          >
            Scroll karein aur dekhein kaise fresh dough se lekar 450°C stone-oven tak aapka pizza tayyar hota hai.
          </motion.p>
          <div className="mt-4 flex justify-center">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="text-cream-dark/60 flex items-center gap-1.5 text-xs"
            >
              <ArrowDown className="w-3.5 h-3.5 text-primary" />
              <span>Scroll to explore</span>
            </motion.div>
          </div>
        </div>

        {/* Storytelling Grid: Sticky Visual Left + Scrolling Chapters Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Pizza Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 flex items-center justify-center py-6">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Dynamic Pulsing Halo */}
              <motion.div
                style={{ opacity: glowOpacity }}
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/40 via-amber-500/25 to-red-600/30 blur-3xl"
              />

              {/* Rotating Orbit Ring */}
              <div className="absolute inset-2 rounded-full border border-dashed border-surface-border animate-[spin_40s_linear_infinite]" />

              {/* Floating Herb / Ingredient 1 */}
              <motion.div
                style={{ y: basilY, rotate: basilRotate }}
                className="absolute -top-6 -left-6 z-20 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md text-xs font-bold text-emerald-600 shadow-lg"
              >
                🌿 Fresh Basil
              </motion.div>

              {/* Floating Herb / Ingredient 2 */}
              <motion.div
                style={{ y: chiliY, rotate: chiliRotate }}
                className="absolute -bottom-6 -right-6 z-20 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-400/30 backdrop-blur-md text-xs font-bold text-red-600 shadow-lg"
              >
                🔥 450°C Oven
              </motion.div>

              {/* Main Scroll-Animated Pizza (Mobile only; Desktop uses continuous FlyingPizzaJourney) */}
              <motion.div
                style={{
                  y: pizzaY,
                  rotate: pizzaRotate,
                  scale: pizzaScale,
                }}
                className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-br from-white/10 to-white/0 shadow-[0_25px_70px_rgba(239,68,68,0.28)] lg:hidden"
              >
                <img
                  src="/pizza-hero.png"
                  alt="Capital Piza Signature"
                  className="w-full h-full object-contain drop-shadow-[0_30px_34px_rgba(122,62,20,0.38)]"
                />
                {/* Center Capital Piza Badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-surface/95 border border-surface-border backdrop-blur-md flex items-center gap-2 shadow-xl whitespace-nowrap">
                  <img
                    src="/logo.jpg"
                    alt="Capital Piza"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="text-[11px] font-black tracking-wider text-cream uppercase">
                    Capital Piza
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scrolling Story Chapters */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-10">
            {STORY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`relative p-6 sm:p-8 rounded-3xl bg-white bg-gradient-to-br ${item.color} border border-surface-border shadow-card3d hover:shadow-lift hover:-translate-y-1 hover:border-primary/30 transition-all duration-300`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-white/80 border border-surface-border shadow-sm flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${item.accent}`} />
                      </div>
                      <div>
                        <span className={`text-[11px] font-bold uppercase tracking-widest ${item.accent}`}>
                          {item.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black font-display text-cream">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <span className="text-3xl font-black text-primary/25 font-display select-none">
                      {item.step}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-cream-dark leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-surface-border">
                    <span className="text-xs font-semibold text-cream/90">
                      ✦ {item.highlight}
                    </span>
                    {idx === STORY_STEPS.length - 1 && onOrderClick && (
                      <button
                        onClick={onOrderClick}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-lg shadow-primary/30 transition active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Order Now</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

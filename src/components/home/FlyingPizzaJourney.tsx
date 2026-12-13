"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { HeroSection } from "./HeroSection";
import { ScrollPizzaStory } from "./ScrollPizzaStory";

interface FlyingPizzaJourneyProps {
  onOrderClick?: () => void;
}

export const FlyingPizzaJourney: React.FC<FlyingPizzaJourneyProps> = ({
  onOrderClick,
}) => {
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001,
  });

  // Continuous path: Starts on Hero Right (0), glides to Story Left (0.38), lands dead-center in orbit circle
  const pizzaX = useTransform(smoothProgress, [0, 0.28, 0.45, 1], ["13vw", "0vw", "-22.5vw", "-22.5vw"]);
  const pizzaY = useTransform(smoothProgress, [0, 0.28, 0.45, 1], ["18vh", "22vh", "12vh", "12vh"]);
  const pizzaRotate = useTransform(smoothProgress, [0, 0.45, 1], [0, 180, 360]);
  const pizzaScale = useTransform(smoothProgress, [0, 0.25, 0.45, 0.85, 1], [0.96, 0.85, 0.96, 0.96, 0.88]);
  const pizzaOpacity = useTransform(smoothProgress, [0, 0.92, 1], [1, 1, 0]);

  return (
    <div ref={journeyRef} className="relative">
      {/* Desktop Continuous Flying Pizza */}
      <div className="hidden lg:block pointer-events-none fixed inset-0 z-10">
        <motion.div
          style={{
            x: pizzaX,
            y: pizzaY,
            scale: pizzaScale,
            opacity: pizzaOpacity,
          }}
          className="absolute top-16 left-1/2 -translate-x-1/2 w-[320px] h-[320px] xl:w-[370px] xl:h-[370px] flex items-center justify-center"
        >
          <motion.img
            style={{ rotate: pizzaRotate }}
            src="/pizza-hero.png"
            alt="Capital Piza Flying"
            className="w-full h-full object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.75)]"
          />
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#14151B]/95 border border-white/15 backdrop-blur-md flex items-center gap-2 shadow-xl whitespace-nowrap">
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

      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Storytelling */}
      <ScrollPizzaStory onOrderClick={onOrderClick} />
    </div>
  );
};

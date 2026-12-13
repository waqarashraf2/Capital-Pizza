export const triggerConfetti = async (options?: {
  particleCount?: number;
  spread?: number;
  origin?: { x?: number; y?: number };
  colors?: string[];
}) => {
  if (typeof window !== "undefined") {
    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti(options);
    } catch {
      // safe fallback
    }
  }
};

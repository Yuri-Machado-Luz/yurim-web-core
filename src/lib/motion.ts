import type { Transition, Variants } from "motion/react";

export const easeOut: Transition = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 28,
  mass: 0.6,
};

// Reveal único, sem retorno: spring macio, sem overshoot visível.
export const springReveal: Transition = {
  type: "spring",
  stiffness: 160,
  damping: 24,
  mass: 0.8,
};

export const fadeUpVariants: Variants = {
  hidden: { y: 14 },
  visible: { y: 0 },
};

export const fadeLeftVariants: Variants = {
  hidden: { x: -14 },
  visible: { x: 0 },
};

export const fadeRightVariants: Variants = {
  hidden: { x: 14 },
  visible: { x: 0 },
};

export const scaleInVariants: Variants = {
  hidden: { scale: 0.98 },
  visible: { scale: 1 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0,
    },
  },
};

export const heroWordContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0,
    },
  },
};

export const heroWordItem: Variants = {
  hidden: { x: -10 },
  visible: {
    x: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-5%" as const,
};

export function staggerDelay(index: number, base = 0.04) {
  return index * base;
}

import type { Transition, Variants } from "motion/react";

// Curva e durações do Reveal da referência: entrada longa, desaceleração suave.
export const easeOut: Transition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 24,
};

// Cards: spring da referência (160/18), um pouco mais contido.
export const springReveal: Transition = {
  type: "spring",
  stiffness: 160,
  damping: 20,
};

// Título de seção: spring mais firme, como o carimbo da referência (220/22).
export const springHeading: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 22,
};

// Hero: spring do título da referência (140/16).
export const springHero: Transition = {
  type: "spring",
  stiffness: 140,
  damping: 16,
};

export const fadeUpVariants: Variants = {
  hidden: { y: 32, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export const fadeLeftVariants: Variants = {
  hidden: { x: -32, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

export const fadeRightVariants: Variants = {
  hidden: { x: 32, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

export const scaleInVariants: Variants = {
  hidden: { scale: 0.96, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0,
    },
  },
};

export const heroWordContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15,
    },
  },
};

export const heroWordItem: Variants = {
  hidden: { y: 36, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: springHero,
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.2,
} as const;

export function staggerDelay(index: number, base = 0.08) {
  return Math.min(index * base, 0.48);
}

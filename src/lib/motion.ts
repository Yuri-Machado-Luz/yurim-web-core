import type { Transition, Variants } from "motion/react";

// Sistema de movimento: uma curva para entradas/saídas e um spring por papel.
// Reveal sempre uma vez só (viewportOnce); reduced-motion corta tudo.

export const easeOut: Transition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

// Indicador de aba e gestos curtos: spring firme, sem overshoot visível.
export const springSoft: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 24,
};

// Cards e blocos: spring da referência (160/18), um pouco mais contido.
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

// Progresso ligado ao scroll (timeline, leitura): suaviza sem atrasar.
export const springScroll: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 30,
  restDelta: 0.001,
};

export const fadeLeftVariants: Variants = {
  hidden: { x: -32, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

export const fadeRightVariants: Variants = {
  hidden: { x: 32, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

// Conteúdo entra 0,08s depois do título da seção (cascata, sem dupla entrada).
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

// Coreografia única do hero: badge, título, parágrafo e ações em sequência.
export const heroSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0,
    },
  },
};

export const heroItem: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: springHero,
  },
};

export const heroWordContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0,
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

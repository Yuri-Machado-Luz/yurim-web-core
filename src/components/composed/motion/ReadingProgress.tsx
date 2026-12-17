"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

import { springScroll } from "@/lib/motion";

// Barra de progresso de leitura no topo, suavizada com spring.
export function ReadingProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, springScroll);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden
      className="bg-primary fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
      style={{ scaleX }}
    />
  );
}

"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

import { springReveal, viewportOnce } from "@/lib/motion";

type FadeInProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function FadeIn({
  children,
  delay = 0,
  initial = { y: 20, opacity: 0 },
  whileInView = { y: 0, opacity: 1 },
  transition = springReveal,
  viewport = viewportOnce,
  ...props
}: FadeInProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div {...(props as ComponentProps<"div">)}>{children}</div>;
  }

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      transition={{ ...transition, delay: Math.min(delay, 0.9) }}
      viewport={viewport}
      {...props}
    >
      {children}
    </motion.div>
  );
}

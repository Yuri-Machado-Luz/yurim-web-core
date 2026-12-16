"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

import { easeOut, viewportOnce } from "@/lib/motion";

type FadeInProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function FadeIn({
  children,
  delay = 0,
  initial = { y: 14 },
  whileInView = { y: 0 },
  transition = easeOut,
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
      transition={{ ...transition, delay: Math.min(delay, 0.15) }}
      viewport={viewport}
      {...props}
    >
      {children}
    </motion.div>
  );
}

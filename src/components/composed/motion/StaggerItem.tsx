"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { springReveal, staggerDelay, viewportOnce } from "@/lib/motion";

type StaggerItemProps = {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "li" | "div" | "article" | "p";
  /** Inherit parent StaggerGroup variants instead of independent whileInView. */
  nested?: boolean;
};

export function StaggerItem({
  children,
  index = 0,
  className,
  as = "li",
  nested = false,
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const Comp =
    as === "li"
      ? motion.li
      : as === "article"
        ? motion.article
        : as === "p"
          ? motion.p
          : motion.div;

  if (reduceMotion) {
    const Static =
      as === "li"
        ? "li"
        : as === "article"
          ? "article"
          : as === "p"
            ? "p"
            : "div";
    return <Static className={className}>{children}</Static>;
  }

  if (nested) {
    return (
      <Comp
        className={className}
        variants={{
          hidden: { y: 36, opacity: 0 },
          visible: { y: 0, opacity: 1, transition: springReveal },
        }}
      >
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      className={className}
      initial={{ y: 36, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={viewportOnce}
      transition={{ ...springReveal, delay: 0.08 + staggerDelay(index) }}
    >
      {children}
    </Comp>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { springHeading } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
  barClassName?: string;
};

// Barra entra com spring firme e o título desliza junto, uma vez só.
export function SectionHeading({
  children,
  className,
  barClassName,
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const bar = (
    <span
      aria-hidden="true"
      className={cn("bg-primary h-8 w-1 shrink-0", barClassName)}
    />
  );

  if (reduceMotion) {
    return (
      <h2 className={cn("flex items-center gap-3", className)}>
        {bar}
        {children}
      </h2>
    );
  }

  return (
    <motion.h2
      className={cn("flex items-center gap-3", className)}
      initial={{ x: -32, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={springHeading}
    >
      <motion.span
        aria-hidden="true"
        className={cn(
          "bg-primary h-8 w-1 shrink-0 origin-center",
          barClassName,
        )}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ ...springHeading, delay: 0.08 }}
      />
      {children}
    </motion.h2>
  );
}

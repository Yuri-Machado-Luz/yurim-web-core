"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { easeOut, heroWordContainer, heroWordItem } from "@/lib/motion";

type HeroTitleProps = {
  title: string;
  className?: string;
};

export function HeroTitle({ title, className }: HeroTitleProps) {
  const reduceMotion = useReducedMotion();
  const words = title.split(" ");

  if (reduceMotion) {
    return <h1 className={className}>{title}</h1>;
  }

  return (
    <motion.h1
      className={className}
      variants={heroWordContainer}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <motion.span variants={heroWordItem} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

type HeroActionsProps = {
  children: ReactNode;
  className?: string;
};

export function HeroActions({ children, className }: HeroActionsProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 12 }}
      animate={{ y: 0 }}
      transition={{ ...easeOut, delay: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

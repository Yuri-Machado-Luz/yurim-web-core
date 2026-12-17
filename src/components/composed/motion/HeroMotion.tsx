"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { heroWordContainer, heroWordItem, springHero } from "@/lib/motion";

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
        <motion.span
          key={`${word}-${index}`}
          variants={heroWordItem}
          className="mr-[0.25em] inline-block last:mr-0"
        >
          {word}
        </motion.span>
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
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...springHero, delay: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

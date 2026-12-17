"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  heroItem,
  heroSequence,
  heroWordContainer,
  heroWordItem,
} from "@/lib/motion";

type HeroBlockProps = {
  children: ReactNode;
  className?: string;
};

// Sequência única do hero: os filhos (HeroItem/HeroTitle) entram em ordem,
// sem delays soltos por peça.
export function HeroSequence({ children, className }: HeroBlockProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={heroSequence}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({ children, className }: HeroBlockProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={heroItem}>
      {children}
    </motion.div>
  );
}

type HeroTitleProps = {
  title: string;
  className?: string;
};

// Palavra a palavra dentro da sequência do hero (herda o gatilho do pai).
export function HeroTitle({ title, className }: HeroTitleProps) {
  const reduceMotion = useReducedMotion();
  const words = title.split(" ");

  if (reduceMotion) {
    return <h1 className={className}>{title}</h1>;
  }

  return (
    <motion.h1 className={className} variants={heroWordContainer}>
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

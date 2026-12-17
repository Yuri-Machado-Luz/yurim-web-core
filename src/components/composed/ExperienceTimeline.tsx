"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import {
  fadeLeftVariants,
  fadeRightVariants,
  springReveal,
  springScroll,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

type ExperienceTimelineProps = {
  items: ExperienceItem[];
};

function ExperienceCard({
  item,
  isActive,
}: {
  item: ExperienceItem;
  isActive: boolean;
}) {
  return (
    <div
      className={cn(
        "surface-glass border-border/60 rounded-2xl border p-6 md:min-h-[11rem] md:p-8",
        "transition-[border-color,box-shadow,opacity] duration-300 ease-out",
        isActive
          ? "border-primary/45 shadow-[var(--shadow-card-hover-subtle)]"
          : "border-border/40",
      )}
    >
      <h3
        className={cn(
          "text-lg font-semibold transition-colors duration-300 md:text-xl",
          "text-foreground",
        )}
      >
        {item.role}
      </h3>
      <div className="text-muted-foreground mt-1 mb-4 flex flex-wrap gap-x-3 gap-y-1 text-sm md:text-base">
        <span className="text-foreground/80 font-medium">{item.company}</span>
        <span>{item.period}</span>
      </div>
      <ul className="flex flex-col gap-2">
        {item.bullets.map((bullet) => (
          <li
            key={bullet}
            className={cn(
              "relative pl-4 text-sm leading-relaxed before:absolute before:left-0 before:font-bold before:content-['·'] md:text-[0.95rem]",
              "text-muted-foreground before:text-primary-text",
            )}
          >
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Progresso da espinha preso ao meio da tela, suavizado com spring.
  // Sem amostragem manual de scroll: a bolinha acompanha a linha,
  // sem drift em relação a ela.
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, springScroll);
  const ballTop = useTransform(progress, (value) => `${value * 100}%`);

  useMotionValueEvent(progress, "change", (value) => {
    if (items.length === 0) return;
    const next = Math.min(items.length - 1, Math.floor(value * items.length));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  // Último card ativa quando entra na tela, mesmo com a espinha
  // ainda curta em relação ao fim da lista.
  useEffect(() => {
    if (reduceMotion) return;
    const last = itemRefs.current[items.length - 1];
    if (!last) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActiveIndex(items.length - 1);
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    observer.observe(last);
    return () => observer.disconnect();
  }, [items.length, reduceMotion]);

  return (
    <div ref={rootRef} className="relative flex flex-col gap-14 md:gap-20">
      <div
        className="pointer-events-none absolute top-4 bottom-4 left-[0.6875rem] w-3 -translate-x-[5px] md:left-1/2 md:-translate-x-1.5"
        aria-hidden
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-px overflow-hidden">
          <motion.div
            className={cn(
              "bg-primary absolute inset-0 origin-top",
              "shadow-[0_0_14px_color-mix(in_srgb,var(--primary)_50%,transparent)]",
            )}
            style={{ scaleY: reduceMotion ? 1 : progress }}
          />
        </div>
        <motion.span
          className={cn(
            "bg-primary absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
            "shadow-[0_0_16px_color-mix(in_srgb,var(--primary)_60%,transparent)]",
          )}
          style={{ top: reduceMotion ? "100%" : ballTop }}
        />
      </div>

      {items.map((item, idx) => {
        const side: "left" | "right" = idx % 2 === 0 ? "left" : "right";
        const isActive = reduceMotion || idx <= activeIndex;
        const enterVariants =
          side === "left" ? fadeLeftVariants : fadeRightVariants;

        const article = (
          <>
            <div
              className="relative z-[1] md:col-start-2 md:row-start-1"
              aria-hidden
            />

            <div
              className={cn(
                "min-w-0 md:row-start-1",
                side === "left"
                  ? "col-start-2 md:col-start-1"
                  : "col-start-2 md:col-start-3",
              )}
            >
              <ExperienceCard item={item} isActive={isActive} />
            </div>

            <div
              className={cn(
                "hidden md:row-start-1 md:block",
                side === "left" ? "md:col-start-3" : "md:col-start-1",
              )}
              aria-hidden
            />
          </>
        );

        const className =
          "relative grid grid-cols-[1.5rem_1fr] items-start gap-5 md:grid-cols-[1fr_1.5rem_1fr] md:gap-10";

        if (reduceMotion) {
          return (
            <article
              key={`${item.company}-${item.role}`}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={className}
              style={{ scrollMarginTop: "50vh" }}
            >
              {article}
            </article>
          );
        }

        return (
          <motion.article
            key={`${item.company}-${item.role}`}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className={className}
            style={{ scrollMarginTop: "50vh" }}
            variants={enterVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={springReveal}
          >
            {article}
          </motion.article>
        );
      })}
    </div>
  );
}

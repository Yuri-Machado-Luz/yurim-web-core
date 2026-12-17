"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Era = { title: string; paragraphs: string[] };

type BioExpandProps = {
  eras: Era[];
  moreLabel: string;
  lessLabel: string;
};

export function BioExpand({ eras, moreLabel, lessLabel }: BioExpandProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = useId();

  return (
    <div className="flex flex-col items-start gap-6">
      <Button
        type="button"
        variant="outline"
        size="lg"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="min-h-12 px-6"
      >
        {open ? lessLabel : moreLabel}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </Button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden"
          >
            <div className="flex flex-col gap-10 pt-2">
              {eras.map((era) => (
                <section key={era.title} className="flex flex-col gap-3">
                  <h3 className="font-heading text-foreground text-xl font-semibold">
                    {era.title}
                  </h3>
                  {era.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-muted-foreground max-w-[72ch] text-lg leading-[1.8]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

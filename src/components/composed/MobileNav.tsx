"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { NavLink } from "./NavLink";

type NavItem = {
  href: string;
  label: string;
  isContact?: boolean;
};

type MobileNavProps = {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
};

// Hambúrguer que vira X: três traços, o do meio some.
function HamburgerIcon({ open }: { open: boolean }) {
  const reduceMotion = useReducedMotion();
  const bar = "bg-current block h-0.5 w-4 rounded-full";
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <span aria-hidden className="flex flex-col items-center gap-1">
      <motion.span
        className={bar}
        animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={transition}
      />
      <motion.span
        className={bar}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={transition}
      />
      <motion.span
        className={bar}
        animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={transition}
      />
    </span>
  );
}

export function MobileNav({ items, openLabel, closeLabel }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={open ? closeLabel : openLabel}
          className="border-border/80 size-11"
        >
          <HamburgerIcon open={open} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[min(100%,20rem)] gap-0 p-0">
        <SheetHeader className="border-border/60 border-b px-5 py-4 pr-14">
          <SheetTitle className="sr-only">{openLabel}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 py-5">
          {items.map((item, index) => (
            <motion.div
              key={item.href}
              initial={reduceMotion ? false : { x: -32, opacity: 0 }}
              animate={open ? { x: 0, opacity: 1 } : { x: -16, opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      delay: open
                        ? 0.08 * index
                        : 0.04 * (items.length - 1 - index),
                      duration: open ? 0.4 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <SheetClose asChild>
                <NavLink
                  item={item}
                  className={cn(
                    item.isContact
                      ? "mt-3 min-h-11 w-full justify-center"
                      : "hover:bg-muted/60 min-h-11 w-full justify-center rounded-lg px-3 py-2.5 text-base after:hidden",
                  )}
                />
              </SheetClose>
            </motion.div>
          ))}
        </nav>
        <span className="sr-only">{closeLabel}</span>
      </SheetContent>
    </Sheet>
  );
}

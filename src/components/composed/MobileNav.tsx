"use client";

import { MenuIcon } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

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

export function MobileNav({ items, openLabel, closeLabel }: MobileNavProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={openLabel}
          className="border-border/80 size-11"
        >
          <MenuIcon className="size-4" strokeWidth={2} />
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
              initial={{ x: -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                delay: 0.08 * index,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SheetClose asChild>
                <NavLink
                  item={item}
                  className={
                    item.isContact
                      ? "mt-3 min-h-11 w-full justify-center"
                      : "hover:bg-muted/60 min-h-11 w-full justify-center rounded-lg px-3 py-2.5 text-base after:hidden"
                  }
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

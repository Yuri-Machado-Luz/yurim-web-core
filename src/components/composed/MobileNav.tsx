"use client";

import { MenuIcon } from "lucide-react";

import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui";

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
  navLabel?: string;
  blogNote?: string;
  availability?: string;
};

export function MobileNav({
  items,
  openLabel,
  closeLabel,
  navLabel,
  blogNote,
  availability,
}: MobileNavProps) {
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
        <nav aria-label={navLabel} className="flex flex-col gap-1 px-4 py-5">
          {items.map((item) => (
            <SheetClose key={item.href} asChild>
              <NavLink
                item={item}
                className={
                  item.isContact
                    ? "mt-3 min-h-11 w-full justify-center"
                    : "hover:bg-muted/60 min-h-11 w-full justify-center rounded-lg px-3 py-2.5 text-base after:hidden"
                }
              />
            </SheetClose>
          ))}
        </nav>
        {availability || blogNote ? (
          <div className="border-border/60 mt-auto flex flex-col gap-1.5 border-t px-5 py-4">
            {availability ? (
              <p className="text-muted-foreground text-sm">{availability}</p>
            ) : null}
            {blogNote ? (
              <p className="text-muted-foreground text-xs leading-relaxed">
                {blogNote}
              </p>
            ) : null}
          </div>
        ) : null}
        <span className="sr-only">{closeLabel}</span>
      </SheetContent>
    </Sheet>
  );
}

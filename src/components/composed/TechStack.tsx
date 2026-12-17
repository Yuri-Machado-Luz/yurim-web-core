"use client";

import { useRef } from "react";

import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { StaggerItem } from "@/components/composed/motion/StaggerItem";
import { cn } from "@/lib/utils";

export type StackCard = { icon: string; name: string; text: string };

export function TechStack({
  items,
  className,
}: {
  items: StackCard[];
  className?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);

  return (
    <ul
      ref={listRef}
      aria-label="Tech stack"
      className={cn(
        "flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto pb-3 [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
        "cursor-grab active:cursor-grabbing",
        className,
      )}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return;
        drag.current = { x: e.clientX, left: listRef.current?.scrollLeft ?? 0 };
      }}
      onPointerMove={(e) => {
        if (!drag.current || !listRef.current) return;
        listRef.current.scrollLeft =
          drag.current.left - (e.clientX - drag.current.x);
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
    >
      {items.map((item, index) => {
        const Svg = techIcons[item.icon as TechIconName];
        return (
          <StaggerItem
            key={item.name}
            index={index}
            className="border-border bg-secondary/50 hover:border-primary/60 flex w-64 shrink-0 snap-start items-start gap-3 rounded-lg border px-4 py-4 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-72"
          >
            {Svg ? (
              <Svg className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
            ) : null}
            <div>
              <p className="text-foreground text-sm font-medium">{item.name}</p>
              <p className="text-muted-foreground text-sm">{item.text}</p>
            </div>
          </StaggerItem>
        );
      })}
    </ul>
  );
}

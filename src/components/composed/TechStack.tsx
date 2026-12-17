"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { cn } from "@/lib/utils";

export type StackCard = { icon: TechIconName; name: string; text: string };

// Ordem por camada: interface, servidor/dados, infraestrutura.
const LAYER: Partial<Record<TechIconName, number>> = {
  react: 0,
  nextjs: 0,
  typescript: 0,
  tailwind: 0,
  html5: 0,
  css3: 0,
  figma: 0,
  nodejs: 1,
  python: 1,
  fastapi: 1,
  postgresql: 1,
  supabase: 1,
  database: 1,
  vercel: 2,
  cloudflare: 2,
  git: 2,
};

function StackList({
  items,
  hidden = false,
}: {
  items: StackCard[];
  hidden?: boolean;
}) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {items.map((item) => {
        const Svg = techIcons[item.icon];
        return (
          <li
            key={item.name}
            className="border-border bg-secondary/50 hover:border-primary/60 flex w-64 shrink-0 items-start gap-3 rounded-lg border px-4 py-4 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-72"
          >
            <span className="flex size-6 shrink-0 items-center justify-center">
              <Svg className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-foreground text-base font-semibold">
                {item.name}
              </p>
              <p className="text-muted-foreground text-sm">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

type TechStackProps = {
  items: StackCard[];
  heading: string;
  pauseLabel: string;
  playLabel: string;
  className?: string;
};

// Faixa contínua: duas cópias e translateX(-50%) em loop.
// Pausa no hover, foco, toque e botão; com a faixa pausada, as setas
// do teclado rolam a região. Parada com prefers-reduced-motion.
export function TechStack({
  items,
  heading,
  pauseLabel,
  playLabel,
  className,
}: TechStackProps) {
  const [paused, setPaused] = useState(false);
  const ordered = [...items].sort(
    (a, b) => (LAYER[a.icon] ?? 1) - (LAYER[b.icon] ?? 1),
  );

  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          {heading}
        </h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? playLabel : pauseLabel}
          className="text-muted-foreground hover:text-foreground inline-flex size-11 items-center justify-center rounded-full transition-colors motion-reduce:hidden"
        >
          {paused ? (
            <Play className="size-4" aria-hidden />
          ) : (
            <Pause className="size-4" aria-hidden />
          )}
        </button>
      </div>
      <div
        role="region"
        aria-label={heading}
        tabIndex={0}
        data-paused={paused || undefined}
        onTouchStart={() => setPaused(true)}
        className={cn(
          "stack-marquee [scrollbar-width:none] overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] pb-3 [&::-webkit-scrollbar]:hidden",
          "focus-visible:ring-ring rounded-lg outline-none focus-visible:ring-3",
          "motion-reduce:[mask-image:none]",
        )}
      >
        <div className="stack-marquee-track flex w-max">
          <StackList items={ordered} />
          <StackList items={ordered} hidden />
        </div>
      </div>
    </div>
  );
}

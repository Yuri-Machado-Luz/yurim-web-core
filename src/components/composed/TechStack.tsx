import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { cn } from "@/lib/utils";

export type StackCard = { icon: string; name: string; text: string };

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
        const Svg = techIcons[item.icon as TechIconName];
        return (
          <li
            key={item.name}
            className="border-border bg-secondary/50 hover:border-primary/60 flex w-64 shrink-0 items-start gap-3 rounded-lg border px-4 py-4 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-72"
          >
            {Svg ? (
              <Svg className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
            ) : null}
            <div>
              <p className="text-foreground text-sm font-medium">{item.name}</p>
              <p className="text-muted-foreground text-sm">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Faixa contínua: duas cópias e translateX(-50%) em loop, como a referência.
// Pausa no hover/foco; parada com prefers-reduced-motion.
export function TechStack({
  items,
  className,
}: {
  items: StackCard[];
  className?: string;
}) {
  return (
    <div
      role="region"
      aria-label="Tech stack"
      tabIndex={0}
      className={cn(
        "stack-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] pb-3",
        "focus-visible:ring-ring rounded-lg outline-none focus-visible:ring-2",
        "motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]",
        className,
      )}
    >
      <div className="stack-marquee-track flex w-max">
        <StackList items={items} />
        <StackList items={items} hidden />
      </div>
    </div>
  );
}

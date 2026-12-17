import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { cn } from "@/lib/utils";

export type StackCard = { icon: string; name: string; text: string };

export function TechStack({
  items,
  className,
}: {
  items: StackCard[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
      aria-label="Tech stack"
    >
      {items.map((item) => {
        const Svg = techIcons[item.icon as TechIconName];
        return (
          <li
            key={item.name}
            className="border-border bg-secondary/50 flex items-start gap-3 rounded-lg border px-4 py-3"
          >
            {Svg ? (
              <Svg className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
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

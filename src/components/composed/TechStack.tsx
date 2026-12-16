import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { cn } from "@/lib/utils";

/**
 * Stack principal em linha estática: só o que uso com confiança e
 * aparece nos projetos selecionados. Sem marquee — a lista é curta
 * o bastante para ser lida de uma vez, também no mobile.
 */
const TECHS: { name: string; icon: TechIconName }[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Supabase", icon: "database" },
];

type TechStackProps = {
  className?: string;
  label?: string;
};

export function TechStack({ className, label = "Tech stack" }: TechStackProps) {
  return (
    <aside className={cn("w-full", className)} aria-label={label}>
      <ul className="flex flex-wrap items-center gap-2 sm:gap-3">
        {TECHS.map((tech) => {
          const Svg = techIcons[tech.icon];
          return (
            <li
              key={tech.name}
              className="border-border bg-secondary/50 text-foreground inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm font-medium sm:px-4"
            >
              <Svg className="size-5 shrink-0" aria-hidden="true" />
              {tech.name}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui";

import { Icon } from "./Icons";
import { Link } from "@/i18n/navigation";
import type { ContentMeta } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Metadados de vitrine por projeto, vindos do i18n
 * (projects.json → cards[slug]). O frontmatter do conteúdo guarda
 * só o essencial; papel, prova, período e tags vivem aqui para o
 * card ser escaneável e traduzível sem duplicar o case.
 */
export type ProjectCardMeta = {
  title?: string;
  problem?: string;
  role?: string;
  proof?: string;
  period?: string;
  proofType?: string;
  tags?: string[];
};

export type ProjectCardLabels = {
  status?: string;
  github: string;
  live: string;
  caseLink: string;
  roleLabel: string;
  proofLabel: string;
  card?: ProjectCardMeta;
};

type ProjectCardProps = {
  project: ContentMeta;
  labels: ProjectCardLabels;
  className?: string;
};

export function ProjectCard({ project, labels, className }: ProjectCardProps) {
  const card = labels.card;
  const title = card?.title ?? project.title;
  const problem = card?.problem ?? project.description;

  return (
    <Card className={cn("flex h-full flex-col", className)}>
      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {card?.proofType ? (
            <Badge variant="outline" className="text-xs">
              {card.proofType}
            </Badge>
          ) : null}
          {labels.status ? (
            <Badge variant="secondary" className="text-xs">
              {labels.status}
            </Badge>
          ) : null}
          {card?.period ? (
            <span className="text-muted-foreground ml-auto text-xs">
              {card.period}
            </span>
          ) : null}
        </div>
        <h3 className="text-xl font-semibold tracking-tight">
          <Link
            href={project.href}
            className="text-foreground hover:text-primary-text transition-colors duration-300 ease-out"
          >
            {title}
          </Link>
        </h3>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        {problem ? (
          <CardDescription className="text-muted-foreground text-sm leading-relaxed">
            {problem}
          </CardDescription>
        ) : null}

        {card?.role || card?.proof ? (
          <dl className="flex flex-col gap-2 text-sm">
            {card.role ? (
              <div className="flex flex-col gap-0.5">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {labels.roleLabel}
                </dt>
                <dd className="text-foreground">{card.role}</dd>
              </div>
            ) : null}
            {card.proof ? (
              <div className="flex flex-col gap-0.5">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {labels.proofLabel}
                </dt>
                <dd className="text-foreground">{card.proof}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {card?.tags?.length ? (
          <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Tags">
            {card.tags.map((tag) => (
              <li
                key={tag}
                className="border-border/70 text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center gap-2 pt-2">
        <Link
          href={project.href}
          className="text-primary-text inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
        >
          {labels.caseLink}
          <span aria-hidden="true">→</span>
        </Link>
        {project.liveLink ? (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="min-h-11 gap-1.5"
          >
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {labels.live}
            </a>
          </Button>
        ) : null}
        {project.github ? (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="min-h-11 gap-1.5"
          >
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" className="h-4 w-4" />
              {labels.github}
            </a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}

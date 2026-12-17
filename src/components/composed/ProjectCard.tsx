import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Icon } from "./Icons";
import { Link } from "@/i18n/navigation";
import type { ContentMeta } from "@/lib/content";
import { statusBadgeClassName } from "@/lib/status";
import { cn } from "@/lib/utils";

export type ProjectCardLabels = {
  format: string;
  status?: string;
  statusKey?: string;
  github: string;
  live: string;
  githubDemo?: string;
  liveDemo?: string;
  confidential?: string;
};

type ProjectCardProps = {
  project: ContentMeta;
  labels: ProjectCardLabels;
  className?: string;
  index?: number;
};

export function ProjectCard({
  project,
  labels,
  className,
  index,
}: ProjectCardProps) {
  const hasActions = Boolean(project.github || project.liveLink);
  const hasFooter = hasActions || Boolean(project.stack?.length);

  return (
    <Card className={cn("relative flex h-full flex-col", className)}>
      <CardHeader className="flex flex-col items-start gap-2.5">
        <div className="w-full min-w-0">
          {index !== undefined ? (
            <p className="text-muted-foreground font-mono text-xs">
              {String(index + 1).padStart(2, "0")}
            </p>
          ) : null}
          <Link
            href={project.href}
            className="group/title focus-visible:after:ring-ring inline-block after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-inset"
            aria-label={project.title}
          >
            <CardTitle
              className={cn(
                "text-xl font-semibold tracking-tight text-balance",
                "text-foreground group-hover/card:text-primary-text transition-colors duration-300 ease-out",
              )}
            >
              {project.title}
            </CardTitle>
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="outline" className="text-xs">
            {project.role ?? labels.format}
          </Badge>
          {project.confidential ? (
            <Badge variant="outline" className="text-xs">
              {labels.confidential}
            </Badge>
          ) : null}
          {labels.status ? (
            <Badge
              variant="outline"
              className={cn("text-xs", statusBadgeClassName(labels.statusKey))}
            >
              {labels.status}
            </Badge>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {project.description ? (
          <CardDescription className="text-muted-foreground line-clamp-3 text-left text-sm text-pretty">
            {project.description}
          </CardDescription>
        ) : null}
      </CardContent>

      {hasFooter ? (
        <CardFooter className="border-border/60 relative z-10 mt-auto flex flex-col items-stretch gap-3 border-t pt-4">
          {project.stack?.length ? (
            <p className="text-muted-foreground font-mono text-xs">
              {project.stack.join(" · ")}
            </p>
          ) : null}
          {hasActions ? (
            <div className="flex gap-2">
              {project.github ? (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="min-h-11 flex-1 gap-1.5"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" className="h-4 w-4" />
                    {project.demoLinks && labels.githubDemo
                      ? labels.githubDemo
                      : labels.github}
                  </a>
                </Button>
              ) : null}
              {project.liveLink ? (
                <Button asChild size="sm" className="min-h-11 flex-1 gap-1.5">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.demoLinks && labels.liveDemo
                      ? labels.liveDemo
                      : labels.live}
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  );
}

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
import { cn } from "@/lib/utils";

export type ProjectCardLabels = {
  format: string;
  status?: string;
  github: string;
  live: string;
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

  return (
    <Card
      className={cn(
        "hover:border-primary/50 relative flex h-full flex-col transition duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {index !== undefined ? (
            <p className="text-muted-foreground font-mono text-xs">
              {String(index + 1).padStart(2, "0")}
            </p>
          ) : null}
          <Link
            href={project.href}
            className="group/title focus-visible:after:ring-ring inline-block after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-offset-2"
            aria-label={project.title}
          >
            <CardTitle
              className={cn(
                "text-xl font-semibold tracking-tight",
                "text-foreground group-hover/title:text-primary-text transition-colors duration-300 ease-out",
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
            <Badge variant="secondary" className="text-xs">
              {labels.status}
            </Badge>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {project.description ? (
          <CardDescription className="text-muted-foreground line-clamp-3 text-sm">
            {project.description}
          </CardDescription>
        ) : null}
        {project.stack?.length ? (
          <p className="text-muted-foreground mt-3 font-mono text-xs">
            {project.stack.join(" · ")}
          </p>
        ) : null}
      </CardContent>

      {hasActions ? (
        <CardFooter className="relative z-10 flex flex-wrap items-center gap-2 pt-2">
          {project.github ? (
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" className="h-4 w-4" />
                {labels.github}
              </a>
            </Button>
          ) : null}
          {project.liveLink ? (
            <Button asChild size="sm" className="gap-1.5">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {labels.live}
              </a>
            </Button>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  );
}

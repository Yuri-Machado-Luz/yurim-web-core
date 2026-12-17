import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import type { ContentMeta } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { statusBadgeClassName } from "@/lib/status";
import { cn } from "@/lib/utils";

export type PostCardLabels = {
  readPost: string;
  format: string;
  status?: string;
  statusKey?: string;
  locale: string;
};

type PostCardProps = {
  post: ContentMeta;
  labels: PostCardLabels;
  className?: string;
};

export function PostCard({ post, labels, className }: PostCardProps) {
  return (
    <Card
      className={cn(
        "h-full min-h-48 gap-0 py-4",
        post.featured && "border-primary/40 bg-muted/60",
        className,
      )}
    >
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-0">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{labels.format}</Badge>
          {labels.status ? (
            <Badge
              variant="outline"
              className={statusBadgeClassName(labels.statusKey)}
            >
              {labels.status}
            </Badge>
          ) : null}
        </div>
        {post.pubDate ? (
          <time
            className="text-muted-foreground text-xs tabular-nums"
            dateTime={post.pubDate}
          >
            {formatDate(post.pubDate, labels.locale)}
          </time>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-1.5 pt-2">
        <CardTitle>
          <h2 className="font-heading text-foreground group-hover/card:text-primary-text text-base leading-snug font-semibold tracking-tight transition-colors duration-300 ease-out md:text-lg">
            <Link
              href={post.href}
              className="focus-visible:ring-ring rounded-sm focus-visible:ring-3 focus-visible:outline-none"
            >
              {post.title}
            </Link>
          </h2>
        </CardTitle>

        {post.description ? (
          <CardDescription className="text-muted-foreground line-clamp-3 text-sm leading-relaxed text-pretty">
            {post.description}
          </CardDescription>
        ) : null}
      </CardContent>

      <CardFooter className="pt-2">
        <Link
          href={post.href}
          className={buttonVariants({ variant: "outline", size: "sm" })}
          aria-label={`${labels.readPost}: ${post.title}`}
        >
          {labels.readPost}
        </Link>
      </CardFooter>
    </Card>
  );
}

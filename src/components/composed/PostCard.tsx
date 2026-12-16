import {
  Badge,
  buttonVariants,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { ContentMeta } from "@/lib/content";
import { cn } from "@/lib/utils";

export type PostCategory =
  "processos-automacao" | "react-next" | "interface" | "transicao";

export type PostMaturity = "nota" | "registro" | "ensaio";

/**
 * Curadoria editorial por slug: categoria do posicionamento e maturidade
 * do texto. O schema de conteúdo não tem esses campos, então o mapa vive
 * aqui, junto do card que os exibe.
 */
export const POST_CURATION: Record<
  string,
  { category: PostCategory; maturity: PostMaturity }
> = {
  "sistema-visual-do-projeto": { category: "interface", maturity: "nota" },
  "migracao-de-arquitetura": { category: "transicao", maturity: "ensaio" },
  changelog: { category: "react-next", maturity: "registro" },
  "meu-portfolio": { category: "react-next", maturity: "registro" },
  "introducao-ao-site": { category: "react-next", maturity: "nota" },
  "hotkey-combo-maker": {
    category: "processos-automacao",
    maturity: "registro",
  },
  "explorer-sort": { category: "processos-automacao", maturity: "registro" },
  "dando-um-tempo": { category: "transicao", maturity: "registro" },
};

export type PostCardLabels = {
  readPost: string;
  category?: string;
  maturity?: string;
  /** Rótulo de data já formatado (revisão ou publicação). */
  dateLabel?: string;
  archivedLabel?: string;
  locale: string;
};

type PostCardProps = {
  post: ContentMeta;
  labels: PostCardLabels;
  className?: string;
};

/**
 * Card único para todos os posts (featured ou não): mesma estrutura,
 * mesma affordance — título linkado + botão "Ver post" no rodapé.
 */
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
          {labels.category ? (
            <Badge variant="outline">{labels.category}</Badge>
          ) : null}
          {labels.maturity ? (
            <Badge variant="secondary">{labels.maturity}</Badge>
          ) : null}
          {labels.archivedLabel ? (
            <Badge variant="secondary">{labels.archivedLabel}</Badge>
          ) : null}
        </div>
        {labels.dateLabel ? (
          <time
            className="text-muted-foreground text-xs tabular-nums"
            dateTime={post.updatedAt ?? post.pubDate}
          >
            {labels.dateLabel}
          </time>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-1.5 pt-2">
        <CardTitle>
          <h2 className="font-heading text-foreground group-hover/card:text-primary-text text-base leading-snug font-semibold tracking-tight transition-colors duration-300 ease-out md:text-lg">
            <Link
              href={post.href}
              className="focus-visible:ring-ring rounded-sm focus-visible:ring-2 focus-visible:outline-none"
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

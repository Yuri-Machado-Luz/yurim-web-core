import { MDXContent } from "@content-collections/mdx/react";
import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Icon } from "@/components/composed/Icons";
import { FadeIn } from "@/components/composed/motion/FadeIn";
import { ReadingProgress } from "@/components/composed/motion/ReadingProgress";
import { PageHeader } from "@/components/composed/PageHeader";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { STATUS_KEY_MAP } from "@/i18n/types";
import { getPost, listPostMeta } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { proseClassName } from "@/lib/prose";
import { statusBadgeClassName } from "@/lib/status";
import { cn } from "@/lib/utils";
import { capitalize } from "@/lib/utils";
import { pageMetadata } from "@/meta";
import { getTranslations } from "next-intl/server";

type PageProps = {
  params: Promise<{ locale: string; slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return listPostMeta().flatMap((post) =>
    routing.locales.map((locale) => ({
      locale,
      slug: [post.slug],
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (slug.length !== 1) return {};

  const post = getPost(slug[0]);
  if (!post) return {};

  return pageMetadata({
    title: capitalize(post.title),
    description: post.description ?? post.title,
    path: post.href,
    locale,
    og: "blog",
    article: {
      publishedTime: post.pubDate,
      modifiedTime: post.updatedAt ?? post.pubDate,
    },
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (slug.length !== 1) notFound();

  const post = getPost(slug[0]);
  if (!post) notFound();

  const [shared, postCopy, projectsCopy] = await Promise.all([
    getTranslations({ locale, namespace: "shared" }),
    getTranslations({ locale, namespace: "post" }),
    getTranslations({ locale, namespace: "projects" }),
  ]);
  const isCase = post.format === "projeto";

  const outdatedDisclaimer = postCopy.raw(
    "outdatedProjectDisclaimer",
  ) as string[];
  const statusKey = post.status ? STATUS_KEY_MAP[post.status] : undefined;

  return (
    <>
      <ReadingProgress />
      <FadeIn>
        <Breadcrumb className="pt-10">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={isCase ? "/projetos" : "/blog"}>
                  {isCase
                    ? shared("navigation.projects")
                    : shared("navigation.blog")}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{post.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </FadeIn>

      <FadeIn delay={0.08}>
        <PageHeader
          title={post.title}
          description={post.description}
          className="gap-2 pt-4 md:pt-6"
        />
      </FadeIn>

      <FadeIn
        delay={0.16}
        className={cn(
          "mt-2 flex flex-wrap items-center gap-2",
          isCase &&
            "surface-glass border-border mt-4 flex-col items-start gap-4 rounded-2xl border px-5 py-5 sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          {isCase && post.role ? (
            <Badge variant="outline">{post.role}</Badge>
          ) : null}
          {statusKey ? (
            <Badge
              variant="outline"
              className={statusBadgeClassName(statusKey)}
            >
              {shared(`status.${statusKey}`)}
            </Badge>
          ) : null}
          {post.confidential ? (
            <Badge variant="outline">{shared("confidential")}</Badge>
          ) : null}
          {post.stack?.length ? (
            <p className="text-muted-foreground font-mono text-xs">
              {post.stack.join(" · ")}
            </p>
          ) : null}
          {post.pubDate ? (
            <time
              className="text-muted-foreground text-sm"
              dateTime={post.pubDate}
            >
              {formatDate(post.pubDate, locale)}
            </time>
          ) : null}
        </div>
        {isCase && (post.github || post.liveLink) ? (
          <div className="flex flex-wrap gap-2">
            {post.github ? (
              <Button asChild variant="outline" size="sm" className="gap-1.5">
                <a href={post.github} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" className="h-4 w-4" />
                  {post.demoLinks
                    ? projectsCopy("githubDemo")
                    : projectsCopy("github")}
                </a>
              </Button>
            ) : null}
            {post.liveLink ? (
              <Button asChild size="sm" className="gap-1.5">
                <a
                  href={post.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {post.demoLinks
                    ? projectsCopy("liveDemo")
                    : projectsCopy("live")}
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </FadeIn>

      <Separator className="my-1" />

      {post.status === "desatualizado" ? (
        <Alert
          variant="destructive"
          className="border-destructive/40 bg-destructive/10 mb-8 gap-2 px-5 py-4 shadow-[0_0_24px_color-mix(in_srgb,var(--destructive)_18%,transparent)]"
        >
          <TriangleAlert className="size-5" aria-hidden />
          <AlertTitle className="text-destructive text-base font-semibold tracking-wide uppercase">
            {postCopy("outdatedWarningTitle")}
          </AlertTitle>
          <AlertDescription className="text-destructive mt-1 flex flex-col gap-3">
            {outdatedDisclaimer.map((line) => (
              <p key={line} className="mb-0!">
                {line}
              </p>
            ))}
            <p className="mb-0!">
              <Link
                href="/blog/changelog"
                className="font-semibold text-white/80 underline-offset-4 hover:underline"
              >
                {postCopy("outdatedProjectLink")}
              </Link>
            </p>
          </AlertDescription>
        </Alert>
      ) : null}

      <article className={proseClassName}>
        <MDXContent code={post.mdx} />
      </article>

      <footer className="mt-10">
        <nav className="flex gap-4 text-sm">
          <Link
            className="text-primary-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            href={isCase ? "/projetos" : "/blog"}
          >
            {isCase ? shared("navigation.projects") : postCopy("backToBlog")}
          </Link>
          <Link
            className="text-primary-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            href="/"
          >
            {postCopy("backToPortfolio")}
          </Link>
        </nav>
      </footer>
    </>
  );
}

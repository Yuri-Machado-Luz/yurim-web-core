import { MDXContent } from "@content-collections/mdx/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/composed";
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Separator,
} from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { POST_CURATION } from "@/components/composed/PostCard";
import { getPost, listPostMeta } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { proseClassName } from "@/lib/prose";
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

  const [shared, postCopy, blog] = await Promise.all([
    getTranslations({ locale, namespace: "shared" }),
    getTranslations({ locale, namespace: "post" }),
    getTranslations({ locale, namespace: "blog" }),
  ]);

  const curation = POST_CURATION[post.slug];
  const languageNote = postCopy("languageNote");

  return (
    <>
      <Breadcrumb className="pt-10">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">{shared("navigation.blog")}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{post.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title={post.title}
        description={post.description}
        className="gap-2 pt-4 md:pt-6"
      />

      <section className="mt-2 flex flex-wrap items-center gap-2">
        {curation ? (
          <Badge variant="outline">
            {blog(`categories.${curation.category}`)}
          </Badge>
        ) : null}
        {curation ? (
          <Badge variant="secondary">
            {blog(`maturity.${curation.maturity}`)}
          </Badge>
        ) : null}
        {post.status === "arquivado" ? (
          <Badge variant="secondary">{postCopy("archived")}</Badge>
        ) : null}
        {post.pubDate ? (
          <time
            className="text-muted-foreground text-sm"
            dateTime={post.pubDate}
          >
            {postCopy("publishedOn", {
              date: formatDate(post.pubDate, locale),
            })}
          </time>
        ) : null}
        {post.updatedAt ? (
          <time
            className="text-muted-foreground text-sm"
            dateTime={post.updatedAt}
          >
            {postCopy("revisedOn", {
              date: formatDate(post.updatedAt, locale),
            })}
          </time>
        ) : null}
      </section>

      <Separator className="my-1" />

      {languageNote ? (
        <p className="text-muted-foreground mb-8 text-sm">{languageNote}</p>
      ) : null}

      {post.status === "desatualizado" ? (
        <p className="text-muted-foreground border-border/60 mb-8 rounded-xl border px-5 py-4 text-sm">
          {postCopy("outdatedNote")}
        </p>
      ) : null}

      <article className={proseClassName}>
        <MDXContent code={post.mdx} />
      </article>

      <footer className="mt-10">
        <nav className="flex gap-4 text-sm">
          <Link
            className="text-primary-text underline-offset-4 hover:underline"
            href="/blog"
          >
            {postCopy("backToBlog")}
          </Link>
          <Link
            className="text-primary-text underline-offset-4 hover:underline"
            href="/"
          >
            {postCopy("backToPortfolio")}
          </Link>
        </nav>
      </footer>
    </>
  );
}

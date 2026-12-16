import type { Metadata } from "next";

import { BlogFeed, PageHeader } from "@/components/composed";
import { FadeIn } from "@/components/composed/motion";
import { POST_CURATION } from "@/components/composed/PostCard";
import type { Format } from "@/i18n/types";
import { listPostMeta } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { createPageMetadata, type LocalePageProps } from "@/meta";
import { getTranslations } from "next-intl/server";

const FORMATS: Format[] = ["nota", "pensamento", "projeto", "planejamento"];

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "blog", {
    path: "/blog",
    og: "blog",
  });
}

export default async function BlogPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const posts = listPostMeta();
  const [blog, shared] = await Promise.all([
    getTranslations({ locale, namespace: "blog" }),
    getTranslations({ locale, namespace: "shared" }),
  ]);

  return (
    <>
      <FadeIn>
        <PageHeader
          title={blog("title")}
          description={blog("description")}
          className="max-w-4xl pt-16 md:pt-20"
        />
      </FadeIn>

      <FadeIn delay={0.1}>
        <BlogFeed
          items={posts.map((post) => {
            const curation = POST_CURATION[post.slug];
            const revised = post.updatedAt;
            return {
              post,
              labels: {
                locale,
                readPost: shared("actions.readPost"),
                category: curation
                  ? blog(`categories.${curation.category}`)
                  : undefined,
                maturity: curation
                  ? blog(`maturity.${curation.maturity}`)
                  : undefined,
                dateLabel: revised
                  ? blog("revisedOn", { date: formatDate(revised, locale) })
                  : post.pubDate
                    ? blog("publishedOn", {
                        date: formatDate(post.pubDate, locale),
                      })
                    : undefined,
                archivedLabel:
                  post.status === "arquivado" ? blog("archived") : undefined,
              },
            };
          })}
          emptyLabel={blog("empty")}
          viewAllLabel={blog("viewAll")}
          filterLabel={blog("filterLabel")}
          startHereTitle={blog("startHereTitle")}
          startHereDescription={blog("startHereDescription")}
          archiveTitle={blog("archiveTitle")}
          archiveDescription={blog("archiveDescription")}
          languageNote={blog("languageNote") || undefined}
          tabs={FORMATS.map((format) => ({
            value: format,
            label: shared(`formatsPlural.${format}`),
          }))}
        />
      </FadeIn>
    </>
  );
}

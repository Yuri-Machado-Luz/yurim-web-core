import type { Metadata } from "next";

import { FadeIn } from "@/components/composed/motion/FadeIn";
import {
  HeroItem,
  HeroSequence,
  HeroTitle,
  SectionHeading,
} from "@/components/composed/motion";
import { RecentWritingList } from "@/components/composed/motion/RecentWritingList";
import { StaggerItem } from "@/components/composed/motion/StaggerItem";
import { ProjectCard } from "@/components/composed/ProjectCard";
import { SocialLinks } from "@/components/composed/SocialLinks";
import { isTechIconName } from "@/assets/icons/tech";
import { TechStack, type StackCard } from "@/components/composed/TechStack";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { STATUS_KEY_MAP } from "@/i18n/types";
import { listByFormat, listPostMeta } from "@/lib/content";
import { createPageMetadata, SITE, type LocalePageProps } from "@/meta";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "home", {
    path: "/",
    titleKey: "metaTitle",
    descriptionKey: "metaDescription",
    og: "portfolio",
  });
}

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  const featuredProjects = listByFormat("projeto")
    .filter((p) => p.featured)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .slice(0, 6);
  // Vitrine da home só com texto atual; os demais posts seguem no blog.
  const recentWriting = listPostMeta()
    .filter(
      (p) =>
        p.format !== "projeto" &&
        p.slug !== "dando-um-tempo" &&
        p.status !== "desatualizado" &&
        p.status !== "arquivado",
    )
    .slice(0, 3);

  const [home, projects, shared] = await Promise.all([
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "projects" }),
    getTranslations({ locale, namespace: "shared" }),
  ]);

  const facts = home.raw("facts") as {
    period: string;
    text: string;
    href?: string;
  }[];
  const stackCards = (
    home.raw("stackCards") as { icon: string; name: string; text: string }[]
  ).filter((card): card is StackCard => isTechIconName(card.icon));
  const aboutTeaser = home.raw("aboutTeaser") as {
    title: string;
    body: string;
    cta: string;
  };

  return (
    <>
      <section className="relative flex min-h-[70svh] flex-col py-12 md:min-h-[calc(100svh-var(--navbar-height,4rem))] md:py-16">
        <div className="bg-primary/15 pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-64 blur-3xl" />

        <div className="grid w-full flex-1 content-center gap-12">
          <HeroSequence className="flex flex-col gap-6">
            <HeroItem>
              <div className="border-border bg-secondary/50 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 motion-reduce:animate-none" />
                  <span className="bg-primary relative inline-flex h-2 w-2 rounded-full" />
                </span>
                <span className="text-foreground text-sm font-medium">
                  {home("badge")}
                </span>
              </div>
            </HeroItem>

            <HeroTitle
              title={home("title")}
              className="font-heading text-foreground max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl"
            />
            <HeroItem>
              <p className="text-muted-foreground max-w-xl text-base sm:text-lg">
                {home("paragraph")}
              </p>
            </HeroItem>
            <HeroItem className="flex flex-wrap items-center gap-3">
              <Button asChild size="4xl" className="h-11 px-5 sm:h-14 sm:px-6">
                <Link href="/sobre">{home("primaryAction")}</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="4xl"
                className="h-11 px-5 sm:h-14 sm:px-6"
              >
                <Link href="/projetos">{home("secondaryAction")}</Link>
              </Button>
              <SocialLinks size="4xl" />
            </HeroItem>
          </HeroSequence>
        </div>

        <FadeIn className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <a
            href="/downloads/curriculo-yuri-machado.pdf"
            download
            className="text-foreground inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
          >
            {home("cvAction")}
          </a>
          <Link
            href="/contato"
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
          >
            {home("contactAction")}
          </Link>
        </FadeIn>

        <FadeIn className="mt-20 w-full shrink-0 pt-4 sm:mt-24 md:mt-28 lg:mt-32">
          <TechStack
            items={stackCards}
            heading={home("stackHeading")}
            pauseLabel={home("stackPause")}
            playLabel={home("stackPlay")}
          />
        </FadeIn>
      </section>

      <section className="flex flex-col gap-6 pt-8 pb-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <SectionHeading className="font-heading text-foreground text-3xl font-semibold md:text-4xl">
              {home("featuredHeading")}
            </SectionHeading>
            <FadeIn delay={0.08}>
              <p className="text-muted-foreground mt-2 text-base md:text-lg">
                {home("featuredDescription")}
              </p>
            </FadeIn>
          </div>
        </div>
        {featuredProjects.length === 0 ? (
          <p className="border-border text-muted-foreground rounded-xl border px-5 py-6">
            {projects("empty")}
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const statusKey = project.status
                ? STATUS_KEY_MAP[project.status]
                : undefined;
              return (
                <StaggerItem
                  key={project.slug}
                  index={index}
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    labels={{
                      format: shared("formats.projeto"),
                      status: statusKey
                        ? shared(`status.${statusKey}`)
                        : undefined,
                      statusKey,
                      github: projects("github"),
                      live: projects("live"),
                      confidential: shared("confidential"),
                    }}
                  />
                </StaggerItem>
              );
            })}
          </ul>
        )}

        <FadeIn delay={0.08}>
          <Link
            href="/projetos"
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center self-start text-sm underline-offset-4 transition-colors duration-300 ease-out hover:underline"
          >
            {home("viewAllFeatured")}
          </Link>
        </FadeIn>

        {
          <RecentWritingList
            heading={home("recentWritingHeading")}
            viewAllLabel={home("viewAllPosts")}
            posts={recentWriting.map((post) => ({
              slug: post.slug,
              href: post.href,
              title: post.title,
              description: post.description,
              pubDate: post.pubDate,
              featured: post.featured,
            }))}
            locale={locale}
          />
        }
      </section>

      <section className="flex flex-col gap-5 py-16 md:py-24">
        <SectionHeading className="font-heading text-foreground max-w-xl text-3xl font-semibold md:text-4xl">
          {aboutTeaser.title}
        </SectionHeading>
        <FadeIn delay={0.08} className="flex flex-col gap-5">
          <p className="text-muted-foreground max-w-xl text-base md:text-lg">
            {aboutTeaser.body}
          </p>
          <ul className="border-border w-full max-w-xl divide-y border-y text-left">
            {facts.map((fact) => (
              <li
                key={fact.period + fact.text}
                className="flex gap-4 py-2 text-sm"
              >
                <span className="text-muted-foreground w-24 shrink-0 font-mono text-xs leading-5">
                  {fact.period}
                </span>
                {fact.href ? (
                  <Link
                    href={fact.href}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {fact.text}
                  </Link>
                ) : (
                  <span className="text-foreground">{fact.text}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild size="lg" className="min-w-42 tracking-wide">
              <Link href="/sobre">{aboutTeaser.cta}</Link>
            </Button>
            <a
              href={`mailto:${SITE.social.email}`}
              className="text-foreground inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
            >
              {SITE.social.email}
            </a>
          </div>
        </FadeIn>
      </section>
    </>
  );
}

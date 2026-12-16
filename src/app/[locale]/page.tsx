import type { Metadata } from "next";

import {
  FadeIn,
  HeroActions,
  HeroTitle,
  MotionSection,
  RecentWritingList,
  StaggerItem,
} from "@/components/composed/motion";
import { ProjectCard, SocialLinks, TechStack } from "@/components/composed";
import type { ProjectCardMeta } from "@/components/composed/ProjectCard";
import { Button } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { listByFormat, listPostMeta } from "@/lib/content";
import { createPageMetadata, type LocalePageProps } from "@/meta";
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
    .slice(0, 3);
  // Vitrine da home só com texto atual/representativo: fora o
  // "Dando um tempo" e posts de stack abandonada (status desatualizado).
  // Os posts continuam no arquivo do blog; aqui é só despromoção.
  const recentWriting = listPostMeta()
    .filter(
      (p) =>
        p.format !== "projeto" &&
        p.slug !== "dando-um-tempo" &&
        p.status !== "desatualizado" &&
        p.status !== "arquivado",
    )
    .slice(0, 3);

  const [home, projects] = await Promise.all([
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "projects" }),
  ]);

  const aboutTeaser = home.raw("aboutTeaser") as {
    title: string;
    body: string;
    cta: string;
  };
  const proofItems = home.raw("proofItems") as {
    value: string;
    label: string;
  }[];
  const projectCards = projects.raw("cards") as Record<string, ProjectCardMeta>;

  return (
    <>
      <section className="relative flex flex-col py-8 sm:py-12 md:min-h-[calc(100svh-var(--navbar-height,4rem))] md:justify-center md:py-16">
        <div className="bg-primary/15 pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-64 blur-3xl" />

        <div className="flex w-full flex-col gap-5 sm:gap-6">
          <FadeIn delay={0.05}>
            <p className="border-border bg-secondary/50 inline-flex w-fit max-w-full items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium sm:px-4 sm:py-2 sm:text-sm">
              <span
                className="bg-muted-foreground h-2 w-2 shrink-0 rounded-full"
                aria-hidden="true"
              />
              <span className="text-foreground">{home("availability")}</span>
            </p>
          </FadeIn>

          <HeroTitle
            title={home("title")}
            className="font-heading text-foreground max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl"
          />
          <FadeIn delay={0.1}>
            <p className="font-heading text-foreground max-w-2xl text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
              {home("description")}
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-muted-foreground max-w-xl text-base sm:text-lg">
              {home("paragraph")}
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-muted-foreground text-sm font-medium">
              {home("contextLine")}
            </p>
          </FadeIn>

          <HeroActions className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild size="2xl" className="w-full sm:w-auto">
              <Link href="/projetos">{home("primaryAction")}</Link>
            </Button>
            <div className="flex flex-row flex-wrap gap-3">
              <Button
                asChild
                variant="outline"
                size="2xl"
                className="flex-1 sm:flex-none"
              >
                <a href="/downloads/curriculo-yuri-machado.pdf" download>
                  {home("cvAction")}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="2xl"
                className="flex-1 sm:flex-none"
              >
                <Link href="/contato">{home("contactAction")}</Link>
              </Button>
            </div>
            <SocialLinks
              size="sm"
              showLabels
              className="gap-2 [&_a]:min-h-11"
            />
          </HeroActions>
        </div>

        <FadeIn delay={0.15} className="mt-10 w-full sm:mt-14">
          <ul
            aria-label={home("proofLabel")}
            className="border-border/60 grid gap-5 border-t pt-6 sm:grid-cols-3"
          >
            {proofItems.map((item) => (
              <li key={item.value} className="flex flex-col gap-1">
                <span className="font-heading text-foreground text-2xl font-semibold tracking-tight">
                  {item.value}
                </span>
                <span className="text-muted-foreground max-w-xs text-sm leading-relaxed">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
          <TechStack label={home("stackLabel")} className="mt-8" />
        </FadeIn>
      </section>

      <MotionSection className="flex flex-col gap-6 pt-8 pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-foreground text-3xl font-semibold md:text-4xl">
              {home("featuredHeading")}
            </h2>
            <p className="text-muted-foreground mt-2 text-base md:text-lg">
              {home("featuredDescription")}
            </p>
          </div>
          <Link
            href="/projetos"
            className="text-muted-foreground hover:text-foreground shrink-0 text-sm underline-offset-4 transition-colors duration-300 ease-out hover:underline"
          >
            {home("viewAllFeatured")}
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <p className="text-muted-foreground">{projects("empty")}</p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <StaggerItem key={project.slug} index={index} className="h-full">
                <ProjectCard
                  project={project}
                  labels={{
                    github: projects("github"),
                    live: projects("live"),
                    caseLink: projects("caseLink"),
                    roleLabel: projects("roleLabel"),
                    proofLabel: projects("proofLabel"),
                    card: projectCards[project.slug],
                  }}
                />
              </StaggerItem>
            ))}
          </ul>
        )}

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
      </MotionSection>

      <MotionSection className="flex flex-col items-center gap-5 py-16 text-center md:py-24">
        <h2 className="font-heading text-foreground max-w-xl text-3xl font-semibold md:text-4xl">
          {aboutTeaser.title}
        </h2>
        <p className="text-muted-foreground max-w-xl text-base md:text-lg">
          {aboutTeaser.body}
        </p>
        <Button asChild size="lg" className="min-h-11 min-w-42 tracking-wide">
          <Link href="/sobre">{aboutTeaser.cta}</Link>
        </Button>
      </MotionSection>
    </>
  );
}

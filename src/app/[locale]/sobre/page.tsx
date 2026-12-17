import type { Metadata } from "next";

import { techIcons, type TechIconName } from "@/assets/icons/tech";
import { ExperienceTimeline } from "@/components/composed/ExperienceTimeline";
import { ResumeDownloads } from "@/components/composed/ResumeDownloads";
import { SocialLinks } from "@/components/composed/SocialLinks";
import { FadeIn } from "@/components/composed/motion/FadeIn";
import { StaggerGroup } from "@/components/composed/motion/StaggerGroup";
import { SectionHeading } from "@/components/composed/motion/SectionHeading";
import { StaggerItem } from "@/components/composed/motion/StaggerItem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/navigation";
import { createPageMetadata, type LocalePageProps } from "@/meta";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";

const SKILL_ICONS: Record<string, TechIconName> = {
  React: "react",
  "Next.js": "nextjs",
  TypeScript: "typescript",
  "HTML / CSS": "html5",
  "Tailwind CSS": "tailwind",
  Astro: "astro",
  Figma: "figma",
  "Node.js": "nodejs",
  Python: "python",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  Git: "git",
  Vercel: "vercel",
  Cloudflare: "cloudflare",
};

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "about", {
    path: "/sobre",
    titleKey: "metaTitle",
    og: "sobre",
  });
}

export default async function AboutPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const [copy, resume] = await Promise.all([
    getTranslations({ locale, namespace: "about" }),
    getTranslations({ locale, namespace: "resume" }),
  ]);

  const bio = copy.raw("bio") as string[];
  const sections = copy.raw("sections") as {
    bio: string;
    expanded: string;
    skills: string;
    skillsLead: string;
    skillsAlso: string;
    experience: string;
    education: string;
    languages: string;
  };
  const expanded = copy.raw("expanded") as Array<{
    period: string;
    text: string;
    href?: string;
  }>;
  const experience = resume.raw("experience") as Array<{
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }>;
  const education = resume.raw("education") as Array<{
    degree: string;
    institution: string;
    detail: string;
    description?: string;
  }>;
  const skillCategories = resume.raw("skillCategories") as Array<{
    label: string;
    skills: string[];
  }>;
  const languages = resume.raw("languages") as Array<{
    name: string;
    level: string;
  }>;
  const quickFacts = [...new Set(resume.raw("quickFacts") as string[])];

  return (
    <div className="flex flex-col gap-14 md:gap-16">
      <header className="grid items-start gap-8 pt-16 md:grid-cols-[1fr_auto] md:pt-20">
        <FadeIn className="flex flex-col gap-4">
          <h1 className="font-heading text-foreground text-4xl font-semibold tracking-tight md:text-5xl">
            {copy("title")}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            {copy("description")}
          </p>
          <div className="mt-2 flex flex-col gap-3">
            <SocialLinks showEmail showLabels size="sm" />
            <ResumeDownloads
              labels={{
                navLabel: copy("downloads.navLabel"),
                heading: copy("downloads.heading"),
                pdf: copy("downloads.pdf"),
                docx: copy("downloads.docx"),
                json: copy("downloads.json"),
                otherFormats: copy("downloads.otherFormats"),
                yaml: copy("downloads.yaml"),
              }}
            />
          </div>
        </FadeIn>

        <aside
          className={cn(
            "surface-glass shrink-0 rounded-xl px-5 py-5",
            "border-border/60 shadow-[var(--shadow-card-subtle)]",
          )}
        >
          <StaggerGroup as="ul" className="flex flex-col gap-2.5">
            {quickFacts.map((fact, i) => (
              <StaggerItem
                key={fact}
                nested
                className="text-muted-foreground flex items-center gap-2 text-sm"
              >
                <span
                  className="bg-primary size-1.5 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span className={cn(i === 0 && "text-foreground font-medium")}>
                  {fact}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </aside>
      </header>

      <section className="flex flex-col gap-6">
        <SectionHeading
          className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
          barClassName="h-7"
        >
          {sections.bio}
        </SectionHeading>
        <StaggerGroup className="flex flex-col gap-5">
          {bio.map((paragraph) => (
            <StaggerItem
              key={paragraph}
              nested
              as="p"
              className="text-muted-foreground max-w-[72ch] text-lg leading-[1.8]"
            >
              {paragraph}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading
          className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
          barClassName="h-7"
        >
          {sections.expanded}
        </SectionHeading>
        <ul className="border-border w-full max-w-3xl divide-y border-y">
          {expanded.map((fact) => (
            <li key={fact.period + fact.text} className="flex gap-4 py-3">
              <span className="text-muted-foreground w-24 shrink-0 font-mono text-xs leading-6">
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
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading
          className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
          barClassName="h-7"
        >
          {sections.education}
        </SectionHeading>
        <StaggerGroup className="grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <StaggerItem
              key={item.degree}
              nested
              as="article"
              className="surface-glass border-border/60 flex h-full flex-col gap-1 rounded-xl border p-5 shadow-[var(--shadow-card-subtle)]"
            >
              <h3 className="text-foreground text-base font-semibold">
                {item.degree}
              </h3>
              <p className="text-muted-foreground">{item.institution}</p>
              <p className="text-muted-foreground text-sm">{item.detail}</p>
              {item.description ? (
                <p className="text-muted-foreground mt-2 text-sm">
                  {item.description}
                </p>
              ) : null}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading
          className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
          barClassName="h-7"
        >
          {sections.languages}
        </SectionHeading>
        <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {languages.map((item) => (
            <StaggerItem
              key={item.name}
              nested
              as="article"
              className="surface-glass border-border/60 flex flex-col gap-1 rounded-xl border px-5 py-4 shadow-[var(--shadow-card-subtle)]"
            >
              <h3 className="text-foreground text-base font-semibold">
                {item.name}
              </h3>
              <span className="text-muted-foreground text-sm">
                {item.level}
              </span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="flex flex-col gap-6">
        <div>
          <SectionHeading
            className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
            barClassName="h-7"
          >
            {sections.skills}
          </SectionHeading>
          <FadeIn delay={0.15}>
            <p className="text-muted-foreground mt-2">{sections.skillsLead}</p>
            <p className="text-muted-foreground mt-1 text-sm">
              {sections.skillsAlso}
            </p>
          </FadeIn>
        </div>
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <StaggerItem
              key={category.label}
              nested
              as="div"
              className="surface-glass border-border/60 flex h-full flex-col gap-4 rounded-2xl border p-6 shadow-[var(--shadow-card-subtle)]"
            >
              <h3 className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => {
                  const Svg = SKILL_ICONS[skill]
                    ? techIcons[SKILL_ICONS[skill]]
                    : null;
                  return (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="gap-1.5 text-xs"
                    >
                      {Svg ? (
                        <Svg className="size-3.5" aria-hidden="true" />
                      ) : null}
                      {skill}
                    </Badge>
                  );
                })}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section id="experiencia" className="flex scroll-mt-24 flex-col gap-8">
        <SectionHeading
          className="font-heading text-foreground text-2xl font-semibold md:text-3xl"
          barClassName="h-7"
        >
          {sections.experience}
        </SectionHeading>
        <ExperienceTimeline items={experience} />
      </section>

      <Separator />

      <FadeIn>
        <section className="flex flex-col items-center justify-center gap-6 py-10 text-center md:py-12">
          <h2 className="font-heading text-foreground text-3xl font-semibold md:text-4xl">
            {copy("ctaTitle")}
          </h2>
          <Button asChild size="lg">
            <Link href="/contato">{copy("cta")}</Link>
          </Button>
        </section>
      </FadeIn>
    </div>
  );
}

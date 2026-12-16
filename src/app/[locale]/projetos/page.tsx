import type { Metadata } from "next";

import { PageHeader, ProjectCard } from "@/components/composed";
import type { ProjectCardMeta } from "@/components/composed/ProjectCard";
import { FadeIn, StaggerItem } from "@/components/composed/motion";
import { Link } from "@/i18n/navigation";
import { STATUS_KEY_MAP, type Format } from "@/i18n/types";
import { listByFormat, type ContentMeta } from "@/lib/content";
import { createPageMetadata, type LocalePageProps } from "@/meta";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "projects", {
    path: "/projetos",
    descriptionKey: "metaDescription",
    og: "projetos",
  });
}

export default async function ProjectsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const projectFormat: Format = "projeto";
  const projects = listByFormat(projectFormat).sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99),
  );
  const featured = projects.filter((p) => p.featured);
  const lab = projects.filter((p) => !p.featured);

  const [shared, copy] = await Promise.all([
    getTranslations({ locale, namespace: "shared" }),
    getTranslations({ locale, namespace: "projects" }),
  ]);

  const projectCards = copy.raw("cards") as Record<string, ProjectCardMeta>;
  const indexColumns = copy.raw("indexColumns") as {
    period: string;
    work: string;
    proofType: string;
  };

  const cardLabels = (project: ContentMeta, showStatus: boolean) => {
    const statusKey = project.status
      ? STATUS_KEY_MAP[project.status]
      : undefined;
    return {
      // Selo de status só no Lab/arquivo; a vitrine se sustenta
      // pelo tipo de prova e pelo período de cada case.
      status:
        showStatus && statusKey ? shared(`status.${statusKey}`) : undefined,
      github: copy("github"),
      live: copy("live"),
      caseLink: copy("caseLink"),
      roleLabel: copy("roleLabel"),
      proofLabel: copy("proofLabel"),
      card: projectCards[project.slug],
    };
  };

  return (
    <>
      <FadeIn>
        <PageHeader
          title={copy("title")}
          description={copy("description")}
          className="pt-16 md:pt-20"
        />
      </FadeIn>

      {projects.length === 0 ? (
        <p className="text-muted-foreground">{copy("empty")}</p>
      ) : (
        <>
          <section aria-labelledby="projetos-selecionados" className="mt-10">
            <h2
              id="projetos-selecionados"
              className="font-heading text-foreground text-2xl font-semibold tracking-tight md:text-3xl"
            >
              {copy("featuredHeading")}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((project, index) => (
                <StaggerItem
                  key={project.slug}
                  index={index}
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    labels={cardLabels(project, false)}
                  />
                </StaggerItem>
              ))}
            </ul>
          </section>

          {lab.length > 0 ? (
            <section aria-labelledby="projetos-lab" className="mt-16">
              <h2
                id="projetos-lab"
                className="font-heading text-foreground text-2xl font-semibold tracking-tight md:text-3xl"
              >
                {copy("labHeading")}
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl text-base">
                {copy("labDescription")}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lab.map((project, index) => (
                  <StaggerItem
                    key={project.slug}
                    index={index}
                    className="h-full"
                  >
                    <ProjectCard
                      project={project}
                      labels={cardLabels(project, true)}
                    />
                  </StaggerItem>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="indice-de-trabalho" className="mt-16 pb-4">
            <h2
              id="indice-de-trabalho"
              className="font-heading text-foreground text-2xl font-semibold tracking-tight md:text-3xl"
            >
              {copy("indexHeading")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-base">
              {copy("indexDescription")}
            </p>
            <div className="border-border/60 mt-6 overflow-x-auto rounded-xl border">
              <table className="w-full min-w-xl border-collapse text-left text-sm">
                <thead>
                  <tr className="border-border/60 bg-secondary/40 border-b">
                    <th
                      scope="col"
                      className="text-muted-foreground px-4 py-3 font-medium"
                    >
                      {indexColumns.period}
                    </th>
                    <th
                      scope="col"
                      className="text-muted-foreground px-4 py-3 font-medium"
                    >
                      {indexColumns.work}
                    </th>
                    <th
                      scope="col"
                      className="text-muted-foreground px-4 py-3 font-medium"
                    >
                      {indexColumns.proofType}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => {
                    const card = projectCards[project.slug];
                    return (
                      <tr
                        key={project.slug}
                        className="border-border/40 border-b last:border-b-0"
                      >
                        <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                          {card?.period ?? "—"}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={project.href}
                            className="text-foreground hover:text-primary-text font-medium underline-offset-4 transition-colors duration-300 ease-out hover:underline"
                          >
                            {card?.title ?? project.title}
                          </Link>
                        </td>
                        <td className="text-muted-foreground px-4 py-3">
                          {card?.proofType ?? "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}

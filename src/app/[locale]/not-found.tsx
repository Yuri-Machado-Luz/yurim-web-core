import type { Metadata } from "next";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";

import { NotFoundView } from "@/components/composed/NotFoundView";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * O locale vem do header do middleware: na fronteira not-found o
 * setRequestLocale do layout não se aplica e getLocale() voltaria
 * para o padrão (pt-BR) mesmo em /en/*.
 */
async function resolveLocale(): Promise<string> {
  const headerLocale = (await headers()).get("x-next-intl-locale");
  return headerLocale &&
    routing.locales.includes(headerLocale as (typeof routing.locales)[number])
    ? headerLocale
    : routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const t = await getTranslations({ locale, namespace: "shared.notFound" });

  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
    alternates: { canonical: undefined, languages: undefined },
  };
}

export default async function NotFound() {
  const locale = await resolveLocale();
  const t = await getTranslations({ locale, namespace: "shared.notFound" });
  const homeHref = getPathname({ href: "/", locale });

  return (
    <NotFoundView
      code={t("code")}
      title={t("title")}
      description={t("description")}
      backHome={t("backHome")}
      homeHref={homeHref}
      illustrationAlt={t("illustrationAlt")}
    />
  );
}

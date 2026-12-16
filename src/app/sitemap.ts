import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { listPostMeta } from "@/lib/content";
import { SITE } from "@/meta";

const STATIC_PATHS = ["/", "/blog", "/projetos", "/sobre", "/contato"] as const;

function localizedUrl(locale: string, path: string) {
  const base = SITE.siteUrl.replace(/\/$/, "");
  if (locale === routing.defaultLocale) {
    return `${base}${path === "/" ? "" : path}` || base;
  }
  return `${base}/${locale}${path === "/" ? "" : path}`;
}

function contentDate(post: {
  updatedAt?: string;
  pubDate?: string;
}): Date | undefined {
  const value = post.updatedAt ?? post.pubDate;
  return value ? new Date(value) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = listPostMeta();
  const entries: MetadataRoute.Sitemap = [];

  // lastModified vem do conteúdo, não da data do build: rebuild sem
  // mudança de conteúdo não deve fingir atualização para o buscador.
  const latestContent = posts
    .map(contentDate)
    .filter((date): date is Date => Boolean(date))
    .sort((a, b) => b.getTime() - a.getTime())[0];
  const latestProject = posts
    .filter((post) => post.format === "projeto")
    .map(contentDate)
    .filter((date): date is Date => Boolean(date))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  for (const locale of routing.locales) {
    for (const path of STATIC_PATHS) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified:
          path === "/projetos"
            ? (latestProject ?? latestContent)
            : latestContent,
        changeFrequency: path === "/blog" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : 0.7,
      });
    }

    for (const post of posts) {
      entries.push({
        url: localizedUrl(locale, post.href),
        lastModified: contentDate(post),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}

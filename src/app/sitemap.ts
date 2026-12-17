import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { listPostMeta } from "@/lib/content";
import { SITE } from "@/meta";

// Páginas com tradução real nos dois idiomas. O blog é só em
// português: fora do sitemap em inglês até ser traduzido, para o
// hreflang não prometer uma tradução que não existe.
const LOCALIZED_PATHS = [
  "/",
  "/projetos",
  "/sobre",
  "/contato",
  "/agora",
] as const;
const PT_ONLY_PATHS = ["/blog"] as const;

function localizedUrl(locale: string, path: string) {
  const base = SITE.siteUrl.replace(/\/$/, "");
  if (locale === routing.defaultLocale) {
    return `${base}${path === "/" ? "" : path}` || base;
  }
  return `${base}/${locale}${path === "/" ? "" : path}`;
}

function languageAlternates(path: string) {
  return {
    languages: Object.fromEntries(
      routing.locales.map((locale) => [locale, localizedUrl(locale, path)]),
    ),
  };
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
    for (const path of LOCALIZED_PATHS) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified:
          path === "/projetos"
            ? (latestProject ?? latestContent)
            : latestContent,
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.7,
        alternates: languageAlternates(path),
      });
    }
  }

  for (const path of PT_ONLY_PATHS) {
    entries.push({
      url: localizedUrl(routing.defaultLocale, path),
      lastModified: latestContent,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const post of posts) {
    entries.push({
      url: localizedUrl(routing.defaultLocale, post.href),
      lastModified: contentDate(post),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}

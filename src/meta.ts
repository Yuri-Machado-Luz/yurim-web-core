import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

export const SITE = {
  name: "Yuri Machado Luz",
  shortName: "Yuri Machado",
  titleDefault: "Yuri Machado Luz",
  titleTemplate: "%s · Yuri Machado Luz",
  description:
    "Yuri Machado Luz — desenvolvedor full-stack em São Paulo, SP. Sistemas web, APIs e automações com React, Next.js e TypeScript.",
  locale: "pt-BR",
  localeOg: "pt_BR",
  siteUrl: "https://www.yurimachado.dev.br",
  author: "Yuri Machado Luz",
  jobTitle: "Full-stack developer / Independent consultant",
  social: {
    github: "https://github.com/Yuri-Machado-Luz",
    linkedin: "https://linkedin.com/in/yurimachadoluz",
    email: "yurimachadoluz@gmail.com",
    phone: "+55 (11) 94935-9394",
    whatsapp: "5511949359394",
  },
  themeColor: "#050404",
} as const;

export const ASSETS = {
  favicon: {
    href: "/favicon.svg",
    type: "image/svg+xml",
  },
  og: {
    size: {
      width: 1200,
      height: 630,
    },
    images: {
      portfolio: {
        url: "/og/portfolio.png",
        alt: SITE.titleDefault,
      },
      blog: {
        url: "/og/blog.png",
        alt: "Blog",
      },
      sobre: {
        url: "/og/sobre.png",
        alt: "Sobre",
      },
      projetos: {
        url: "/og/projetos.png",
        alt: "Projetos",
      },
      contato: {
        url: "/og/contato.png",
        alt: "Contato",
      },
    },
  },
} as const;

export type OgKind = keyof typeof ASSETS.og.images;

export const SITE_ICONS = {
  icon: [{ url: ASSETS.favicon.href, type: ASSETS.favicon.type }],
  shortcut: [ASSETS.favicon.href],
  apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
};

export const SEO_KEYWORDS = [
  "Yuri Machado",
  "full-stack",
  "Next.js",
  "APIs",
  "automações",
  "sistemas web",
  "São Paulo",
] as const;

export const OG_SIZE = ASSETS.og.size;

export function getOgImage(kind: OgKind = "portfolio") {
  return ASSETS.og.images[kind];
}

function absoluteUrl(path: string): string {
  const base = SITE.siteUrl.replace(/\/$/, "");
  if (path.startsWith("http")) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

const DESCRIPTION_EN =
  "Yuri Machado Luz — full-stack developer in São Paulo, Brazil. Web systems, APIs, and automation with React, Next.js, and TypeScript.";

const KEYWORDS_EN = [
  "Yuri Machado",
  "full-stack developer",
  "Next.js",
  "APIs",
  "automation",
  "web systems",
  "São Paulo",
] as const;

export function rootMetadata(locale?: string): Metadata {
  const description = locale === "en" ? DESCRIPTION_EN : SITE.description;
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] =
      loc === routing.defaultLocale ? absoluteUrl("/") : absoluteUrl(`/${loc}`);
  }

  return {
    metadataBase: new URL(SITE.siteUrl),
    title: {
      default: SITE.titleDefault,
      template: SITE.titleTemplate,
    },
    description,
    applicationName: SITE.shortName,
    authors: [{ name: SITE.author, url: SITE.siteUrl }],
    creator: SITE.author,
    publisher: SITE.author,
    keywords: [...(locale === "en" ? KEYWORDS_EN : SEO_KEYWORDS)],
    category: "technology",
    icons: SITE_ICONS,
    manifest: "/manifest.webmanifest",
    alternates: {
      canonical:
        locale && locale !== routing.defaultLocale
          ? absoluteUrl(`/${locale}`)
          : absoluteUrl("/"),
      languages,
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : SITE.localeOg,
      url: SITE.siteUrl,
      siteName: SITE.name,
      title: SITE.titleDefault,
      description,
      images: [
        {
          url: getOgImage("portfolio").url,
          width: OG_SIZE.width,
          height: OG_SIZE.height,
          alt: getOgImage("portfolio").alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.titleDefault,
      description,
      images: [getOgImage("portfolio").url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  locale?: string;
  og?: OgKind;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
  };
}) {
  const image = getOgImage(input.og ?? "portfolio");
  const routePath =
    input.locale && input.locale !== routing.defaultLocale
      ? `/${input.locale}${input.path}`
      : input.path;
  const url = absoluteUrl(routePath);

  // O blog só existe em português. Sem hreflang para o inglês e com
  // canonical apontando para a versão em português, a URL /en/blog/*
  // não promete uma tradução que não existe nem compete no índice.
  const isBlog = input.path === "/blog" || input.path.startsWith("/blog/");
  const languages: Record<string, string> = {};
  if (isBlog) {
    languages[routing.defaultLocale] = absoluteUrl(input.path);
  } else {
    for (const loc of routing.locales) {
      languages[loc] =
        loc === routing.defaultLocale
          ? absoluteUrl(input.path)
          : absoluteUrl(`/${loc}${input.path}`);
    }
  }
  const canonical =
    isBlog && input.locale && input.locale !== routing.defaultLocale
      ? absoluteUrl(input.path)
      : url;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical,
      languages,
    },
    ...(isBlog && input.locale && input.locale !== routing.defaultLocale
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      type: input.article ? "article" : "website",
      ...(input.article
        ? {
            publishedTime: input.article.publishedTime,
            modifiedTime: input.article.modifiedTime,
            authors: input.article.authors ?? [SITE.author],
          }
        : {}),
      locale: input.locale === "en" ? "en_US" : SITE.localeOg,
      url,
      siteName: SITE.name,
      title: `${input.title} · ${SITE.shortName}`,
      description: input.description,
      images: [
        {
          url: image.url,
          width: OG_SIZE.width,
          height: OG_SIZE.height,
          alt: input.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} · ${SITE.shortName}`,
      description: input.description,
      images: [image.url],
    },
  };
}

export type LocalePageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export async function createPageMetadata(
  params: Promise<{ locale: string }>,
  namespace: string,
  opts: {
    path: string;
    titleKey?: string;
    descriptionKey?: string;
    og?: OgKind;
  },
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace });
  return pageMetadata({
    title: t(opts.titleKey ?? "title"),
    description: t(opts.descriptionKey ?? "description"),
    path: opts.path,
    locale,
    og: opts.og,
  });
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.author,
    url: SITE.siteUrl,
    email: SITE.social.email,
    jobTitle: SITE.jobTitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressCountry: "BR",
    },
    sameAs: [SITE.social.github, SITE.social.linkedin],
  };
}

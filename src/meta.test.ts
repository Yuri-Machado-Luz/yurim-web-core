import { describe, expect, it } from "vitest";

import { getOgImage, pageMetadata, personJsonLd, rootMetadata } from "./meta";

const SITE_URL = "https://www.yurimachado.dev.br";

describe("rootMetadata", () => {
  it("usa português sem prefixo como canonical e hreflang padrão", () => {
    const metadata = rootMetadata("pt-BR");

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/`,
      languages: {
        en: `${SITE_URL}/en`,
        "pt-BR": `${SITE_URL}/`,
      },
    });
    expect(metadata.description).toContain("desenvolvedor full-stack");
    expect(metadata.openGraph).toMatchObject({
      locale: "pt_BR",
      url: SITE_URL,
    });
    expect(metadata.keywords).toContain("automações");
  });

  it("trata locale ausente como o padrão (pt-BR)", () => {
    const metadata = rootMetadata();

    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/`);
    expect(metadata.openGraph).toMatchObject({ locale: "pt_BR" });
  });

  it("prefixa /en no canonical e traduz descrição, keywords e og:locale", () => {
    const metadata = rootMetadata("en");

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/en`,
      languages: {
        en: `${SITE_URL}/en`,
        "pt-BR": `${SITE_URL}/`,
      },
    });
    expect(metadata.description).toContain("full-stack developer");
    expect(metadata.openGraph).toMatchObject({ locale: "en_US" });
    expect(metadata.keywords).toContain("automation");
    expect(metadata.keywords).not.toContain("automações");
  });
});

describe("pageMetadata", () => {
  it("mantém pt-BR sem prefixo e anuncia hreflang en com /en", () => {
    const metadata = pageMetadata({
      title: "Sobre",
      description: "Sobre o Yuri",
      path: "/sobre",
      locale: "pt-BR",
    });

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/sobre`,
      languages: {
        en: `${SITE_URL}/en/sobre`,
        "pt-BR": `${SITE_URL}/sobre`,
      },
    });
    expect(metadata).not.toHaveProperty("robots");
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      locale: "pt_BR",
      url: `${SITE_URL}/sobre`,
      title: "Sobre · Yuri Machado",
    });
  });

  it("prefixa /en no canonical e no og:url da versão em inglês", () => {
    const metadata = pageMetadata({
      title: "About",
      description: "About Yuri",
      path: "/sobre",
      locale: "en",
    });

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/en/sobre`,
      languages: {
        en: `${SITE_URL}/en/sobre`,
        "pt-BR": `${SITE_URL}/sobre`,
      },
    });
    expect(metadata).not.toHaveProperty("robots");
    expect(metadata.openGraph).toMatchObject({
      locale: "en_US",
      url: `${SITE_URL}/en/sobre`,
    });
  });

  it("sem locale, assume a rota em português", () => {
    const metadata = pageMetadata({
      title: "Projetos",
      description: "Projetos",
      path: "/projetos",
    });

    expect(metadata.alternates.canonical).toBe(`${SITE_URL}/projetos`);
    expect(metadata.alternates.languages).toEqual({
      en: `${SITE_URL}/en/projetos`,
      "pt-BR": `${SITE_URL}/projetos`,
    });
  });

  it("blog em pt-BR só anuncia hreflang pt-BR", () => {
    const metadata = pageMetadata({
      title: "Blog",
      description: "Blog",
      path: "/blog",
      locale: "pt-BR",
      og: "blog",
    });

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/blog`,
      languages: { "pt-BR": `${SITE_URL}/blog` },
    });
    expect(metadata).not.toHaveProperty("robots");
  });

  it("post em /en/blog aponta canonical para o pt, sem hreflang en e com noindex", () => {
    const metadata = pageMetadata({
      title: "Um post",
      description: "Descrição do post",
      path: "/blog/um-post",
      locale: "en",
      og: "blog",
      article: {
        publishedTime: "2026-01-10",
        modifiedTime: "2026-01-12",
      },
    });

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/blog/um-post`,
      languages: { "pt-BR": `${SITE_URL}/blog/um-post` },
    });
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-01-10",
      modifiedTime: "2026-01-12",
      authors: ["Yuri Machado Luz"],
      locale: "en_US",
      // og:url segue a URL acessada (/en/...), diferente do canonical.
      url: `${SITE_URL}/en/blog/um-post`,
    });
  });

  it("não confunde rota que apenas começa com 'blog' com o blog", () => {
    const metadata = pageMetadata({
      title: "Blogroll",
      description: "Links",
      path: "/blogroll",
      locale: "en",
    });

    expect(metadata.alternates).toEqual({
      canonical: `${SITE_URL}/en/blogroll`,
      languages: {
        en: `${SITE_URL}/en/blogroll`,
        "pt-BR": `${SITE_URL}/blogroll`,
      },
    });
    expect(metadata).not.toHaveProperty("robots");
  });

  it("usa a imagem OG do kind pedido, com alt igual ao título da página", () => {
    const metadata = pageMetadata({
      title: "Contato",
      description: "Fale comigo",
      path: "/contato",
      locale: "pt-BR",
      og: "contato",
    });

    expect(metadata.openGraph.images).toEqual([
      {
        url: "/og/contato.png",
        width: 1200,
        height: 630,
        alt: "Contato",
      },
    ]);
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Contato · Yuri Machado",
      images: ["/og/contato.png"],
    });
  });

  it("sem kind, cai na imagem OG do portfólio", () => {
    const metadata = pageMetadata({
      title: "Início",
      description: "Início",
      path: "/",
      locale: "pt-BR",
    });

    expect(metadata.openGraph.images).toEqual([
      expect.objectContaining({ url: "/og/portfolio.png" }),
    ]);
    expect(getOgImage()).toEqual({
      url: "/og/portfolio.png",
      alt: "Yuri Machado Luz",
    });
  });
});

describe("personJsonLd", () => {
  it("aponta para o site e para os perfis sociais oficiais", () => {
    expect(personJsonLd()).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Yuri Machado Luz",
      url: SITE_URL,
      sameAs: [
        "https://github.com/Yuri-Machado-Luz",
        "https://linkedin.com/in/yurimachadoluz",
      ],
    });
  });
});

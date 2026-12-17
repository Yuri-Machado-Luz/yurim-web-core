import { describe, expect, it, vi } from "vitest";

// A collection real é gerada em .content-collections a partir dos .md;
// aqui ela é substituída por fixtures para testar só a lógica de
// ordenação/filtro de content.ts, sem depender do conteúdo publicado.
vi.mock("content-collections", () => {
  const post = (overrides: Record<string, unknown>) => ({
    draft: false,
    title: "Título",
    description: "Descrição",
    status: "ativo",
    featured: false,
    format: "nota",
    href: "/blog/post",
    content: "corpo em markdown",
    mdx: "mdx compilado",
    ...overrides,
  });

  return {
    // Ordem propositalmente embaralhada em relação ao resultado esperado.
    allPosts: [
      post({
        slug: "recente",
        pubDate: "2026-01-01",
        href: "/blog/recente",
      }),
      post({
        slug: "rascunho-destaque",
        draft: true,
        featured: true,
        pubDate: "2027-01-01",
        href: "/blog/rascunho-destaque",
      }),
      post({
        slug: "antigo-destaque",
        featured: true,
        pubDate: "2024-01-01",
        href: "/blog/antigo-destaque",
      }),
      post({
        slug: "sem-data",
        format: "pensamento",
        href: "/blog/sem-data",
      }),
      post({
        slug: "meio",
        format: "projeto",
        pubDate: "2025-01-01",
        href: "/blog/meio",
      }),
      post({
        slug: "destaque-recente",
        featured: true,
        format: "projeto",
        pubDate: "2025-06-01",
        href: "/blog/destaque-recente",
      }),
      post({
        slug: "mesma-data",
        pubDate: "2025-01-01",
        href: "/blog/mesma-data",
      }),
    ],
  };
});

import { allPosts } from "content-collections";

import { getPost, listByFormat, listPostMeta } from "./content";

describe("listPostMeta", () => {
  it("filtra drafts, põe featured primeiro e ordena por pubDate desc", () => {
    expect(listPostMeta().map((post) => post.slug)).toEqual([
      // Featured primeiro, do mais novo para o mais antigo — mesmo que
      // "recente" (2026) seja mais novo que os dois destaques.
      "destaque-recente",
      "antigo-destaque",
      // Depois os demais, também por data desc; sem pubDate vai para o fim.
      "recente",
      "meio",
      "mesma-data",
      "sem-data",
    ]);
  });

  it("não vaza mdx nem content na listagem, mas mantém o resto do meta", () => {
    const [first] = listPostMeta();

    expect(first).not.toHaveProperty("mdx");
    expect(first).not.toHaveProperty("content");
    expect(first).toMatchObject({
      slug: "destaque-recente",
      format: "projeto",
      featured: true,
      draft: false,
      href: "/blog/destaque-recente",
      pubDate: "2025-06-01",
    });
  });

  it("não reordena a collection original", () => {
    const before = allPosts.map((post) => post.slug);

    listPostMeta();
    listByFormat("projeto");
    getPost("recente");

    expect(allPosts.map((post) => post.slug)).toEqual(before);
  });
});

describe("listByFormat", () => {
  it("filtra pelo formato mantendo a ordenação da listagem", () => {
    expect(listByFormat("projeto").map((post) => post.slug)).toEqual([
      "destaque-recente",
      "meio",
    ]);
    expect(listByFormat("nota").map((post) => post.slug)).toEqual([
      "antigo-destaque",
      "recente",
      "mesma-data",
    ]);
    expect(listByFormat("planejamento")).toEqual([]);
  });
});

describe("getPost", () => {
  it("retorna o post completo, com mdx e content", () => {
    expect(getPost("recente")).toMatchObject({
      slug: "recente",
      content: "corpo em markdown",
      mdx: "mdx compilado",
    });
  });

  it("não encontra draft nem slug inexistente", () => {
    expect(getPost("rascunho-destaque")).toBeNull();
    expect(getPost("nao-existe")).toBeNull();
  });
});

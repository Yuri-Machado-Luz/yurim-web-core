# yurim-web-core

Portfólio e blog de Yuri Machado Luz. Next.js, conteúdo versionado no repositório.

Site: [www.yurimachado.dev.br](https://www.yurimachado.dev.br)

[![CI](https://github.com/Yuri-Machado-Luz/yurim-web-core/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Yuri-Machado-Luz/yurim-web-core/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Yuri-Machado-Luz/yurim-web-core?label=release)](https://github.com/Yuri-Machado-Luz/yurim-web-core/releases)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-uso%20restrito-lightgrey)](LICENSE)

## Stack

- Next.js 16, React 19, TypeScript
- next-intl: `pt-BR` padrão, `en` em `/en`
- Content Collections: posts em Markdown, sem CMS
- Tailwind CSS v4, shadcn/ui, Motion
- Imagens Open Graph geradas com `next/og`
- Formulário de contato via EmailJS, no servidor
- semantic-release, GitHub Actions, Vercel, pnpm

## Como rodar

Requer Node.js 22 e pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

As variáveis do [`.env.example`](.env.example) são do formulário de contato. Sem elas o site roda; o formulário não envia.

| Script                              | Uso                                  |
| ----------------------------------- | ------------------------------------ |
| `pnpm dev`                          | Desenvolvimento                      |
| `pnpm build` / `pnpm start`         | Produção                             |
| `pnpm lint`                         | ESLint                               |
| `pnpm typecheck`                    | Content collections + `tsc --noEmit` |
| `pnpm format` / `pnpm format:check` | Prettier                             |
| `pnpm test`                         | Vitest                               |
| `pnpm ui:add`                       | Adiciona componente shadcn           |

## Estrutura

```text
content/                  posts em Markdown, formato pela pasta
src/app/[locale]/         rotas em pt-BR e en
src/app/api/contato/      endpoint do formulário
src/app/og/[kind]/        imagens Open Graph
src/components/ui/        primitivas shadcn/ui
src/components/composed/  componentes do site
src/i18n/                 roteamento e textos por idioma
src/lib/                  helpers e schemas
src/styles/               tokens e tema
src/meta.ts               metadados e SEO
docs/adr/                 decisões de arquitetura
```

Código novo: rota em `src/app/[locale]/`, componente do site em `composed/`, primitiva em `ui/`, lógica em `src/lib/`, post em `content/<formato>/<slug>.md`, teste ao lado do arquivo testado.

## Conteúdo e idiomas

Posts são arquivos Markdown validados por schema e compilados no build. Publicar é commitar e fazer deploy.

A interface é bilíngue. Os posts são só em português.

## Decisões

Registradas em [`docs/adr/`](docs/adr/): conteúdo versionado sem CMS, i18n `as-needed`, OG dinâmica por seção, semantic-release na main, Tailwind com shadcn/ui.

## Limitações

- Posts só em português.
- O formulário depende do EmailJS. Sem cota ou fora do ar, a mensagem não chega. Não há armazenamento próprio.
- Imagem Open Graph é por seção, não por post.

## Testes

Vitest cobre: helper `cn`, listagem de posts, schema do contato, metadados por idioma e a rota de OG. Não há testes de componente nem end-to-end. O CI roda lint, formatação, typecheck, testes e build. O axe roda no CI só como relatório, sem bloquear.

## Branches

| Branch        | Papel                        |
| ------------- | ---------------------------- |
| `main`        | Estável, tags `vX.Y.Z`       |
| `development` | Trabalho, sem versão própria |

O trabalho é em `development`, que não gera versão. A release sai só na `main`, com semver limpo (`vX.Y.Z`): promoção é merge de `development` em `main`, e o semantic-release calcula o próximo número pelos commits desde a última tag. Depois, merge de `main` de volta em `development` para alinhar `CHANGELOG.md` e `package.json`.

Commits seguem Conventional Commits. `feat:` gera minor, `fix:` gera patch.

Changelog para visitantes: [yurimachado.dev.br/blog/changelog](https://www.yurimachado.dev.br/blog/changelog). Versões: [releases](https://github.com/Yuri-Machado-Luz/yurim-web-core/releases).

## Licença

Código disponível para leitura e estudo. Não é open source. Uso comercial, redistribuição e reaproveitamento do conteúdo e da identidade visual exigem autorização escrita. Termos em [`LICENSE`](LICENSE).

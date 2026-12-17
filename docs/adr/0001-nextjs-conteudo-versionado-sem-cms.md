# 0001 — Next.js com conteúdo versionado, sem CMS

Status: aceita

## Contexto

Portfólio e blog no mesmo site. Pouco conteúdo, um autor só.

## Decisão

Next.js 16 com App Router. Posts em Markdown em `content/<formato>/<slug>.md`, validados por schema e compilados no build com Content Collections. O formato vem da pasta. Publicar é commitar e fazer deploy.

## Consequências

- Conteúdo com histórico e diff. Erro de frontmatter quebra o build.
- Sem serviço externo de conteúdo para manter.
- Corrigir texto exige commit e deploy.

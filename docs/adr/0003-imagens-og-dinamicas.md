# 0003 — Imagens OG dinâmicas por seção

Status: aceita

## Contexto

Cada seção precisa de imagem Open Graph, gerada no servidor, sem PNG mantido à mão.

## Decisão

Gerar por rota com `next/og`, em `src/app/og/[kind]/`. Tipos fechados: portfólio, blog, sobre, projetos, contato. Visual com grade, anéis, logo e as fontes do site. Tipo fora da lista retorna 404.

## Consequências

- Mudou a identidade, muda o código da rota.
- Layout limitado ao que o Satori suporta.
- Imagem por seção, não por post.

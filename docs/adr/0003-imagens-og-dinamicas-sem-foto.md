# 0003 — Imagens OG dinâmicas sem foto

Status: aceita

## Contexto

Cada seção precisa de imagem Open Graph. Sem PNG mantido à mão e sem foto pessoal.

## Decisão

Gerar por rota com `next/og`, em `src/app/og/[kind]/`. Tipos fechados: portfólio, blog, sobre, projetos, contato. Visual com grade, anéis, logo e as fontes do site. Tipo fora da lista retorna 404.

## Consequências

- Mudou a identidade, muda o código da rota.
- Layout limitado ao que o Satori suporta.
- Imagem por seção, não por post.

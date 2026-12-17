# 0002 — i18n `as-needed` com pt-BR padrão e en

Status: aceita

## Contexto

Interface em português e inglês, sem prefixo nas URLs principais.

## Decisão

next-intl com `pt-BR` padrão e `en`, `localePrefix: "as-needed"`, sem detecção automática. Português sem prefixo, inglês em `/en/...`. Textos em `src/i18n/contents/{locale}/`. Posts só em português: páginas do blog não declaram alternativa em inglês e `/en/blog/*` aponta o canonical para a versão em português.

## Consequências

- URLs em português curtas e canônicas.
- Texto novo de interface precisa dos dois idiomas.
- Troca de idioma é manual, pelo seletor.

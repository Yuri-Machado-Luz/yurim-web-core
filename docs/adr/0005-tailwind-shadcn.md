# 0005 — Tailwind CSS com shadcn/ui

Status: aceita

## Contexto

Identidade visual própria. Menu, diálogo e formulário precisam de comportamento acessível pronto.

## Decisão

Tailwind CSS v4, tokens em `src/styles/`. Primitivas shadcn/ui sobre Radix, copiadas para `src/components/ui/`. Componentes do site em `src/components/composed/`.

## Consequências

- Comportamento acessível do Radix, visual próprio.
- Atualizar primitiva é trabalho manual.
- Primitiva reutilizável em `ui/`, componente do site em `composed/`.

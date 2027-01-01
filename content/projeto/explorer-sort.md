---
title: Explorer Sort
description: "Contribuição open source à extensão Explorer Sort, integrada pelo mantenedor na v0.3.0 em janeiro de 2027."
status: ativo
draft: false
order: 4
featured: false
role: contribuição open source
stack: ["TypeScript", "VS Code Extension API"]
github: "https://github.com/Jinchanghyeok/explorer-sort"
pubDate: 2026-06-08
updatedAt: 2027-01-01
---

Contribuição ao projeto [Explorer Sort](https://github.com/Jinchanghyeok/explorer-sort), extensão do VS Code mantida pelo Jinchanghyeok para ordenação de arquivos e pastas por regras e prioridades configuráveis. A extensão não é minha: abri o [PR #5](https://github.com/Jinchanghyeok/explorer-sort/pull/5) com as mudanças abaixo, e quem decide o que entra é o mantenedor. Ele integrou a contribuição em 1º de janeiro de 2027, dentro do [PR #10](https://github.com/Jinchanghyeok/explorer-sort/pull/10), da v0.3.0, com a autoria dos commits preservada. Até lá, o projeto tinha saído desta lista, em dezembro de 2026, porque a contribuição ainda não tinha sido integrada.

## Contribuições

### File Nesting

Agrupamento de arquivos relacionados com padrões glob e suporte a `${capture}`: `Component.tsx`, `Component.test.tsx` e `Component.stories.tsx` colapsam em uma entrada única no Explorer, em projetos com muitos arquivos por componente. O agrupamento é só visual, nenhum arquivo muda de lugar, e vem desligado por padrão.

### Drag & Drop Reordering

Reorganização por arraste, incluindo o nível raiz do workspace. Antes, levar um item para a raiz exigia editar o `.vscode/settings.json` manualmente; agora as prioridades são salvas automaticamente depois do arraste.

### Suporte pt-BR

Português do Brasil como terceiro idioma, ao lado do inglês e do coreano. Migrei a internacionalização do `package.nls.json` para uma estrutura modular em `src/locales/`, com fallback de idioma exato para prefixo e depois inglês, e traduzi todas as strings da interface, incluindo o `package.nls.pt-br.json`.

Na v0.3.0 entraram também correções do mantenedor de transferência segura de arquivos, ordenação estável e testes de regressão. A página do Marketplace ainda mostra a versão anterior, sem o pt-BR.

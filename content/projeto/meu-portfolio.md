---
title: Meu portfólio
description: "Meu site precisava provar, no próprio código, o trabalho que eu vendo: bilíngue, sem foto e fácil de manter sozinho."
draft: false
status: ativo
order: 1
featured: true
github: "https://github.com/Yuri-Machado-Luz/yurim-web-core"
liveLink: "https://www.yurimachado.dev.br"
updatedAt: 2026-12-16
---

**Status:** em produção · **Período:** atual · **Papel:** design e desenvolvimento, solo

Este site é o meu produto mais público — e o mais fácil de conferir. Quem avalia meu trabalho pode abrir a página, ler o código e ver o histórico de releases. Por isso ele funciona como prova: se eu digo que construo sistemas web com cuidado, o próprio portfólio precisa sustentar isso.

## O problema

A versão anterior do site não representava mais nem a stack nem o posicionamento que eu uso hoje. Projetos e textos antigos ocupavam a vitrine, e a identidade dependia de foto pessoal e de imagens de compartilhamento (OG) montadas à mão. Manter aquilo atualizado custava mais do que deveria para um site pessoal.

## Restrições

- Manutenção solo: publicar um texto ou projeto novo não pode virar um projeto à parte.
- Dois idiomas (pt-BR e en) sem duplicar a estrutura do site.
- Identidade visual mantida — fundo escuro, vermelho, Fraunces e Inter — mas sem foto pessoal.
- As URLs das imagens OG precisavam continuar as mesmas, para não quebrar compartilhamentos antigos.

## Decisões

- **Next.js 16, React 19 e TypeScript** com App Router e `next-intl` para as rotas `/en`, em vez de manter a stack anterior: é a mesma base dos sistemas que construo hoje, então o portfólio exercita o que eu vendo.
- **Conteúdo em Markdown versionado no repositório**, gerado no build, em vez de um CMS: escrever, revisar e publicar segue o mesmo fluxo do código, com histórico no Git.
- **Imagens OG geradas por código** (`next/og`), com logo e tipografia da marca no lugar da foto: qualquer página nova nasce com imagem de compartilhamento consistente, sem arquivo manual.
- **CI completa e releases versionadas** (lint, format, typecheck, testes e build; semantic-release com canal de desenvolvimento e canal estável): o processo de publicação é o mesmo que eu usaria num produto de cliente.

```text
Conteúdo versionado → Build (páginas + OG) → CI → Deploy
```

## Resultado

O site está em produção em [yurimachado.dev.br](https://www.yurimachado.dev.br), bilíngue, sem foto, com OG gerada por código nas mesmas URLs de antes e releases versionadas no repositório público. Não afirmo número de tráfego ou de performance: sem medição instalada, seria chute — prefiro deixar a prova no que dá para abrir e conferir.

## Meu papel

Solo, do design ao deploy: identidade, interface, conteúdo, código e processo de release. Os componentes de base partem de um kit (shadcn) adaptado aos tokens da marca; o resto — estrutura, i18n, OG dinâmica e pipeline — é construção minha.

## O que faria diferente

O fluxo de branches com dois canais gera atrito na promoção para a versão estável, com conflito recorrente em arquivos de versão e changelog. Para um site deste tamanho, eu simplificaria o fluxo e gastaria a energia em medição: instalar analytics sem cookies e medir performance de verdade, para o próximo case ter número medido em vez de prática declarada.

## Stack e práticas

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · next-intl · next/og · GitHub Actions · Vercel

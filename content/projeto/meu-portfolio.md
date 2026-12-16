---
title: Meu portfólio
description: "Este site. Bilíngue, sem foto, conteúdo em Markdown."
draft: false
status: ativo
order: 1
featured: true
github: "https://github.com/Yuri-Machado-Luz/yurim-web-core"
liveLink: "https://www.yurimachado.dev.br"
updatedAt: 2026-12-16
---

**Status:** em produção · **Papel:** design e desenvolvimento, solo

Fiz este site para apresentar meu trabalho. Código público em [yurim-web-core](https://github.com/Yuri-Machado-Luz/yurim-web-core).

## Problema

A versão anterior usava outra stack. Projetos e textos antigos ocupavam a página inicial. As imagens de compartilhamento eram arquivos feitos à mão, um para cada página.

## Decisões

- Next.js 16, React 19 e TypeScript. Versão em inglês em `/en`, com `next-intl`.
- Conteúdo em Markdown no repositório. Publicar um texto é um commit. Dispensa CMS.
- Imagens de compartilhamento geradas por código, nas mesmas URLs de antes. Link antigo continua funcionando.
- Sem foto pessoal. A identidade fica no logo e na tipografia.
- CI com lint, typecheck, testes e build a cada mudança. Releases com semantic-release.

## Resultado

No ar em [yurimachado.dev.br](https://www.yurimachado.dev.br), em português e inglês. Atualizo o conteúdo direto no repositório.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · next-intl · next/og · GitHub Actions · Vercel

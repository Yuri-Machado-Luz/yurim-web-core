---
title: Portfólio, blog e projetos num site só
description: "Em desenvolvimento contínuo, atualmente em sua quinta versão."
draft: false
status: ativo
order: 1
featured: true
role: produto próprio
stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"]
github: "https://github.com/Yuri-Machado-Luz/yurim-web-core"
liveLink: "https://www.yurimachado.dev.br"
---

Este site. Portfólio, blog e projetos em uma única aplicação, em português e inglês. Ele evolui junto comigo: são cinco gerações até aqui, e cada uma mudou porque eu aprendi algo que mudou o jeito de construir.

## O problema

Portfólio, blog e currículo viviam separados. Atualizar um não atualizava o outro, e a informação desencontrava: o que eu fazia num lugar não aparecia no outro.

## O problema das versões anteriores

A v1 era React puro, em cima de um template genérico. Na época eu ainda não tinha experiência para construir um site com componentes reutilizáveis feitos por mim. Era uma página só, com os projetos escritos dentro do código: mudar um texto era abrir o componente e editar o array. Sem blog, sem Markdown, sem geração estática. O formulário de contato saía do navegador para um serviço de terceiros.

Na v2 mudei para o Quartz. Eu uso o Obsidian para notas e achei que a integração facilitaria gerenciar o conteúdo. Ganhei publicação de notas de verdade, com busca, grafo de links e backlinks, e o conteúdo saiu de dentro do código. Depois percebi que customizar do jeito que eu queria sem alterar todo o código fonte era inviável demais. O site era um sistema que eu tinha acoplado na minha base de notas e configurado com alguns YAMLs, não um exemplo técnico meu. O conteúdo ainda vivia em outro repositório, ligado por submódulo.

Na v3 fui para o Astro. A stack fazia sentido para o que eu queria, pela divisão e separação de conteúdo. Portfólio e blog voltaram para o mesmo site, com o conteúdo em Markdown validado no build e um sistema visual com tokens próprios. Mas muitas animações e integrações com React não funcionavam bem do jeito que o Astro lida com essas outras stacks. No código da época, o React nem chegou a entrar.

Na v4 mudei para o Next.js, ainda em dois projetos separados, seguindo o estilo de seções separadas do Astro: portfólio num app, blog em outro, em domínios diferentes. A arquitetura era inferior e o custo aparecia na manutenção. Tema e idioma precisavam atravessar os dois sites por cookie, os tokens de marca existiam duplicados nos dois repositórios com um script para sincronizar, e navbar, rodapé e toggles existiam duas vezes, em stacks diferentes. Cada rota em inglês era um arquivo copiado. O changelog do portfólio morava no repositório do blog. Atualizar um fato meu pedia tocar dois repositórios e dois deploys, e nenhum dos dois tinha teste ou CI.

Com o tempo ficou claro que unificar tudo numa coisa só faria muito mais sentido. Foi assim que chegamos na v5: um app Next.js só, com rota única para os dois idiomas, conteúdo numa coleção só de Markdown, formulário com endpoint no servidor e imagem de compartilhamento gerada por seção. O que a v4 duplicava, a v5 mantém num lugar só.

## Decisões

A v4 tinha separado portfólio e blog. Na v5, unifiquei de volta: uma aplicação Next.js com portfólio, blog (apenas em pt-BR) e projetos com case.

- v1 — React puro.
- v2 — Quartz, a partir das minhas notas.
- v3 — Astro, portfólio e blog juntos.
- v4 — cisão: portfólio em Next.js, blog separado.
- v5 — unificação: tudo de volta num app Next.js só.

Post e projeto entram por commit, em Markdown, validados no build. O histórico fica no repositório, junto com o código, e o currículo sai da mesma fonte em PDF, DOCX, JSON e YAML, sem manter quatro arquivos na mão.

A mensagem do formulário vai direto para meu e-mail, com validação no servidor e limite de envios por IP. Sem serviço de formulário de terceiros no caminho.

Visitas medidas de forma anônima, sem cookies. Imagem de compartilhamento gerada por seção, no servidor.

Com `prefers-reduced-motion`, faixa de stack, timeline e entradas param.

Mudei também o fluxo de trabalho: desenvolvo novas atualizações em `development`, sem gerar bump de versão. Na promoção para a `main`, acrescentei semantic-release, que calcula a versão pelos commits. 

Changelog, 38 testes e CI a cada mudança.

## Resultado

Um lugar só para manter: mudo o conteúdo uma vez e site, blog, projetos e currículo acompanham. Publicado na Vercel, com preview a cada mudança.

## Código

O código está no GitHub: github.com/Yuri-Machado-Luz/yurim-web-core. O site é yurimachado.dev.br.

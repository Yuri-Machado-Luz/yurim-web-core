---
title: Portfólio, blog e projetos num site só
description: "Cinco gerações até aqui: como meu código evoluiu comigo."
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

## Decisões

- **Juntar tudo num app só.** A v4 tinha separado portfólio e blog. Na v5, unifiquei de volta: uma aplicação Next.js com portfólio, blog (apenas em pt-BR) e projetos com case.
  - v1 — React puro.
  - v2 — Quartz, a partir das minhas notas.
  - v3 — Astro, portfólio e blog juntos.
  - v4 — cisão: portfólio em Next.js, blog separado.
  - v5 — unificação: tudo de volta num app Next.js só.
- **Conteúdo em Markdown, sem CMS.** Post e projeto entram por commit, validados no build. O histórico fica no repositório, junto com o código.
- **Currículo gerado da mesma fonte.** PDF, DOCX, JSON e YAML para baixar, sem manter quatro arquivos na mão.
- **Formulário próprio.** A mensagem vai direto para meu e-mail, com validação no servidor e limite de envios por IP. Sem serviço de formulário de terceiros no caminho.
- **Medição sem cookies.** Visitas medidas de forma anônima. Imagem de compartilhamento gerada por seção, no servidor.
- **Dois canais de versão.** `main` estável e `development` em alpha, com semantic-release, changelog, 38 testes e CI a cada mudança. As decisões técnicas ficam registradas em `docs/adr`.
- **Animação que respeita quem visita.** Com `prefers-reduced-motion`, faixa de stack, timeline e entradas param.

## Resultado

Um lugar só para manter: mudo o conteúdo uma vez e site, blog, projetos e currículo acompanham. Publicado na Vercel, com preview a cada mudança.

## Código

O código está no GitHub: github.com/Yuri-Machado-Luz/yurim-web-core. O site é yurimachado.dev.br.

## O problema das versões anteriores

A v1 era React puro, em cima de um template genérico. Na época eu ainda não tinha experiência para construir um site com componentes reutilizáveis feitos por mim.

Na v2 mudei para o Quartz. Eu uso o Obsidian para notas e achei que a integração facilitaria gerenciar o conteúdo. Depois percebi que customizar do jeito que eu queria sem alterar todo o código fonte era inviável demais.

Na v3 fui para o Astro. A stack fazia sentido para o que eu queria, pela divisão e separação de conteúdo. Mas muitas animações e integrações com React não funcionavam bem do jeito que o Astro lida com essas outras stacks.

Na v4 mudei para o Next.js, ainda em dois projetos separados, seguindo o estilo de seções separadas do Astro. Com o tempo ficou claro que unificar tudo numa coisa só faria muito mais sentido.

Foi assim que chegamos na v5.

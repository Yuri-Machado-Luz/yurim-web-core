---
title: Portfólio, blog e projetos num site só
description: "Cinco gerações até aqui, conteúdo em Markdown no repositório e deploy a cada merge."
draft: false
status: ativo
order: 1
featured: true
role: produto próprio
stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"]
github: "https://github.com/Yuri-Machado-Luz/yurim-web-core"
liveLink: "https://www.yurimachado.dev.br"
---

Este site.

Portfólio, blog e projetos em uma única aplicação.

Ele evolui junto comigo. São cinco gerações até aqui:

- **v1** — React puro.
- **v2** — Quartz, a partir das minhas notas.
- **v3** — Astro, portfólio e blog juntos.
- **v4** — cisão: portfólio em Next.js, blog separado.
- **v5** — unificação: tudo de volta num app Next.js só.

## O que tem aqui

- Portfólio em português e inglês. Português na raiz, inglês em `/en`.
- Blog (apenas em pt-BR)
- Projetos com case: problema, o que eu fiz, resultado.
- Currículo para baixar em PDF, DOCX, JSON e YAML.
- Formulário de contato próprio. A mensagem vai direto para meu e-mail.

## Como funciona

- Publicado na Vercel, com preview a cada mudança.
- Conteúdo em Markdown no repositório, validado no build. Sem CMS, posts via commit.
- Imagem de compartilhamento gerada por seção, no servidor.
- Medição de visitas anônima, sem cookies.
- 38 testes, CI a cada mudança, versão com changelog. Decisões técnicas registradas em `docs/adr`.
- Versão automática com semantic-release em dois canais: `main` estável e `development` em alpha.
- Endpoint do formulário validado no servidor, com limite de tamanho e de envios por IP.
- Animações respeitam `prefers-reduced-motion`: faixa de stack, timeline e entradas param.

Código no GitHub.

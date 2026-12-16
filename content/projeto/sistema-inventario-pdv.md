---
title: Sistema de inventário e PDV
description: "Inventário, vendas e margem de uma loja. Em uso desde 2026."
draft: false
status: ativo
order: 2
featured: true
pubDate: 2026-12-16
updatedAt: 2026-12-16
---

**Status:** em uso · **Período:** 2026 · **Papel:** produto, desenvolvimento e suporte, solo

Sistema interno de inventário e ponto de venda para uma loja. Nome e dados da loja ficam fora daqui.

## Problema

Produtos, estoque e vendas sem sistema próprio. Margem e lucro saíam por estimativa. O custo de um item nem sempre é conhecido na venda: pode ser brinde, ou aparece depois.

## Decisões

- Custo com três estados: definido, brinde e pendente. Com custo pendente, o relatório marca o lucro como parcial.
- Venda registrada em transação no PostgreSQL. Baixa de estoque e movimentação entram juntas. Cancelar a venda devolve o estoque.
- Preço e custo gravados no item da venda. Alterar o cadastro depois não muda venda antiga.
- Acesso com login e base separada de outros projetos meus. Os dados são comerciais.
- Uso pelo celular, na loja. Termos simples na tela, sem jargão de contabilidade.

## Resultado

Em uso na loja. Produtos, estoque, vendas com brinde e relatório com faturamento, custo, lucro bruto, margem e ticket médio. Exportação em CSV.

## Stack

Next.js · TypeScript · Supabase (Auth, PostgreSQL, RLS) · PWA · Vercel

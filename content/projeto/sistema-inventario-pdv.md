---
title: Sistema de inventário e PDV
description: "Sistema interno de estoque e vendas para uma loja. Em uso desde 2026."
draft: false
status: ativo
order: 2
featured: true
pubDate: 2026-12-16
updatedAt: 2026-12-16
---

Sistema interno de inventário e ponto de venda. Nome e dados da loja omitidos.

## O problema

Produtos, estoque e vendas eram controlados sem sistema próprio. O custo nem sempre é conhecido na hora da venda: item de brinde, custo que só aparece depois. Custo desconhecido tratado como zero distorce o relatório de margem.

## Como funciona

- Cadastro de produtos com custo e preço de venda
- Estados de custo: definido, brinde, pendente
- Venda baixa o estoque e registra a movimentação
- Cancelamento devolve o estoque
- Relatório com faturamento, custo, lucro bruto, margem e ticket médio
- Exportação em CSV

## Stack

Next.js, TypeScript, Supabase (PostgreSQL, Auth, RLS), Vercel. Uso principal no celular.

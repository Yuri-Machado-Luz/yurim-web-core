---
title: Sistema de inventário e PDV
description: "Estoque e vendas de uma loja, com custo de brinde e custo pendente tratados à parte. Em uso desde 2026."
draft: false
status: ativo
order: 2
featured: true
role: sistema interno
stack: ["Next.js", "TypeScript", "Supabase", "Vercel"]
pubDate: 2026-12-16
updatedAt: 2026-12-16
---

Sistema interno de inventário e ponto de venda para uma loja. Nome e dados omitidos. Em uso desde 2026, principalmente no celular.

## O problema

Estoque e vendas sem sistema próprio. O custo nem sempre é conhecido na hora da venda: item de brinde, custo que só aparece depois. Tratar custo desconhecido como zero distorce a margem.

## Decisões

- Custo em três estados: definido, brinde, pendente. O relatório separa o que ainda não tem custo.
- Venda baixa o estoque; cancelamento devolve. Toda movimentação fica registrada.
- Relatório com faturamento, custo, lucro bruto, margem e ticket médio. Exportação em CSV.

## Stack

Next.js, TypeScript, Supabase (PostgreSQL, Auth, RLS), Vercel.

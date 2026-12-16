---
title: Sistema de inventário e PDV
description: "Uma loja controlava produtos, estoque e vendas sem sistema próprio — e o custo nem sempre é conhecido na hora da venda."
draft: false
status: ativo
order: 2
featured: true
pubDate: 2026-12-16
updatedAt: 2026-12-16
---

**Status:** em uso real · **Período:** 2026 · **Papel:** produto, desenvolvimento e suporte, solo

Sistema interno de inventário e ponto de venda para uma loja real, apresentado aqui de forma anonimizada: sem nome da loja, sem dados comerciais e sem telas com informação de verdade. O que dá para mostrar é o problema, as regras e as decisões — que é onde o trabalho está.

## O problema

Produtos, estoque e vendas eram controlados sem um sistema próprio, o que torna margem e lucro uma estimativa. O detalhe que quebra a conta: o custo nem sempre é conhecido na hora da venda. Um item pode ser brinde de fornecedor, ou o custo só aparece depois. Tratar custo desconhecido como zero infla o lucro e esconde o problema justamente no relatório que deveria mostrá-lo.

## Restrições

- A operadora principal não é técnica: a interface precisa ser clara no uso diário, sem jargão contábil e sem tom casual demais.
- Uso no celular, na loja: experiência mobile-first, instalável como PWA.
- Dados comerciais sensíveis: repositório privado, acesso autenticado e sem cadastro público.
- Regra de dinheiro com casos de borda reais — brinde, custo pendente, cancelamento — sem número falso no relatório.

## Decisões

- **Estados de custo explícitos** (definido, brinde, pendente) em vez de custo opcional: quando o custo está pendente, o lucro aparece como parcial e sinalizado, não como um número fechado e errado.
- **Venda atômica no banco** (PostgreSQL via Supabase, com RLS e funções transacionais): registrar a venda baixa o estoque e grava a movimentação na mesma transação; cancelar restaura o estoque de forma idempotente, sem depender de o clique acontecer uma vez só.
- **Preço e custo congelados no item da venda**: mudar o cadastro depois não reescreve o histórico de vendas já feitas.
- **Next.js + Supabase em base separada** de outros projetos meus, em vez de reaproveitar infraestrutura: isolamento de dados comerciais vale mais que a economia de reaproveitar.
- **API de agente com chaves hasheadas, escopos e registro de auditoria**, para automação assistida operar o sistema sem acesso direto ao banco.

```text
Cadastro → Venda (baixa de estoque) → Movimentação → Relatório
```

## Resultado

O sistema está em uso real na loja: cadastro de produtos, movimentações de estoque, vendas com itens de brinde e relatório com faturamento, custo da mercadoria, lucro bruto, margem e ticket médio, com exportação em CSV. Resultado de uso em número — tempo economizado, erro evitado — eu só afirmo quando houver registro; por enquanto, a prova é o sistema rodando e o relatório fechando com as regras acima.

## Meu papel

Solo, do levantamento ao deploy e ao suporte: entender como a loja opera, desenhar as regras de custo e estoque, construir, publicar e ajustar a partir do uso real.

## O que faria diferente

Definiria papéis e permissões por função mais cedo, em vez de tratar acesso como um bloco só, e colocaria testes automatizados nas regras de dinheiro desde a primeira versão — são exatamente os casos de borda (brinde, custo pendente, cancelamento) que mais merecem regressão impossível.

## Stack e práticas

Next.js · TypeScript · Supabase (Auth, PostgreSQL, RLS) · PWA mobile-first · Vercel

---
title: Sistema de PDV e Estoque Unificado
description: "Custo de brinde e custo pendente tratados à parte, para a margem não sair distorcida. Em uso todo dia desde 2026."
draft: false
status: ativo
order: 2
featured: true
role: sistema interno
confidential: true
demoLinks: true
github: "https://github.com/Yuri-Machado-Luz/demo-inventario"
liveLink: "https://demo-inventario.yunilib.com"
stack: ["Next.js", "TypeScript", "Supabase", "Vercel"]
pubDate: 2026-12-16
updatedAt: 2026-12-17
---

Sistema interno de inventário e ponto de venda para uma loja. Em uso todo dia desde 2026, principalmente no celular: é nele que a loja vende e controla o estoque.

## O problema

Estoque e vendas sem sistema próprio. O custo nem sempre é conhecido na hora da venda: item de brinde, custo que só aparece depois. Tratar custo desconhecido como zero distorce a margem.

## Decisões

- Custo em três estados: definido, brinde, pendente. O relatório separa o que ainda não tem custo.
- Venda baixa o estoque; cancelamento devolve. Toda movimentação fica registrada.
- Relatório com faturamento, custo, lucro bruto, margem e ticket médio. Exportação em CSV.

## A demonstração

![Tela de vendas da demonstração: grade de produtos com preço e estoque ao lado do carrinho com itens, forma de pagamento e total](/images/demo-inventario-pdv.webp)

O sistema real é fechado, com login e dados da loja. Para conhecer a interface e as regras de cálculo, fiz uma versão de demonstração: [demo-inventario.yunilib.com](https://demo-inventario.yunilib.com). O código dela está no [GitHub](https://github.com/Yuri-Machado-Luz/demo-inventario).

Os dados ficam no navegador de quem visita. Nada é enviado para servidor, nada fica salvo. Produtos de exemplo já vêm cadastrados para testar na hora.

### O que dá para fazer

- Cadastrar produtos com custo, preço de venda e estoque.
- Registrar vendas no caixa, com desconto, brinde e cancelamento.
- Acompanhar faturamento, custo, lucro bruto e margem no relatório.
- Exportar em CSV.
- Consultar o glossário: CMV, margem, ticket médio e os outros termos do relatório, com exemplo numérico.

### Como funciona

- Next.js, TypeScript, Tailwind CSS. Dados em localStorage.
- Identidade visual deste portfólio.

## Diferenças para a demonstração

- Sem login e sem usuários: o oficial tem acesso por conta, com permissões.
- Dados só no navegador: limpar o navegador apaga tudo. O oficial guarda no banco de dados, com histórico.
- Produtos e vendas de exemplo, fictícios. Nenhum dado da loja aparece aqui.
- Sem sincronização entre aparelhos: cada visita é uma cópia isolada.
- Versão oficial também possuí API própria

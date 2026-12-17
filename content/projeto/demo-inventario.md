---
title: Sistema de inventário e PDV — demonstração
description: "Dados só no navegador, produtos de exemplo já cadastrados. Dá para testar caixa, relatório e glossário sem cadastro."
draft: true
status: arquivado
order: 4
featured: false
role: demonstração
stack: ["Next.js", "TypeScript", "Tailwind CSS"]
github: "https://github.com/Yuri-Machado-Luz/demo-inventario"
liveLink: "https://demo-inventario.yunilib.com"
pubDate: 2026-12-17
updatedAt: 2026-12-17
---

O sistema de inventário e ponto de venda que eu mantenho para uma loja, em versão de demonstração.

Os dados ficam no navegador de quem visita. Nada é enviado para servidor, nada fica salvo. Produtos de exemplo já vêm cadastrados para testar na hora.

## O que dá para fazer

- Cadastrar produtos com custo, preço de venda e estoque.
- Registrar vendas no caixa, com desconto, brinde e cancelamento.
- Acompanhar faturamento, custo, lucro bruto e margem no relatório.
- Exportar em CSV.
- Consultar o glossário: CMV, margem, ticket médio e os outros termos do relatório, com exemplo numérico.

## Como funciona

- Next.js, TypeScript, Tailwind CSS. Dados em localStorage.
- Identidade visual deste portfólio.

Demonstração em demo-inventario.yunilib.com. Código no GitHub.

## Diferenças para a demonstração

- Sem login e sem usuários: o oficial tem acesso por conta, com permissões.
- Dados só no navegador: limpar o navegador apaga tudo. O oficial guarda no banco de dados, com histórico.
- Produtos e vendas de exemplo, fictícios. Nenhum dado da loja aparece aqui.
- Sem sincronização entre aparelhos: cada visita é uma cópia isolada.
- Versão oficial também possuí API própria

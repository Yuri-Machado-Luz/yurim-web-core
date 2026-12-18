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

Sistema de estoque e ponto de venda de uma loja. Está em uso todo dia desde 2026, principalmente no celular: é nele que a loja vende e controla o estoque. Eu construí e mantenho sozinho.

## O problema

A loja não tinha nenhum controle de estoque. A cada evento, a equipe precisava contar o estoque na mão, item por item.

As vendas também não eram controladas. A única informação que existia era o valor de cada venda na maquininha de cartão: sem saber o que saiu, quanto custou ou quanto sobrou.

Foi para resolver isso que o sistema foi desenvolvido.

O ponto mais delicado sempre foi o custo: nem sempre ele é conhecido na hora da venda. Tem item de brinde, tem custo que só aparece depois. Se o sistema trata custo desconhecido como zero, a margem sai distorcida e o relatório mente sem avisar.

## Decisões

- **Custo em três estados: definido, brinde e pendente.** O relatório separa o que ainda não tem custo, em vez de fingir que custou zero. Quando o custo aparece, ele entra e a margem se corrige.
- **Toda movimentação registrada.** Venda baixa o estoque, cancelamento devolve, e o histórico por produto fica guardado. Erro de caixa se resolve olhando o registro, não a memória de quem vendeu.
- **Relatório direto.** Faturamento, custo, lucro bruto, margem e ticket médio numa tela só, com exportação em CSV.
- **Consulta por agente.** A versão oficial tem uma API de consulta via MCP. Qualquer agente (Claude, Muse, Gemini, ChatGPT) conecta e responde pelo chat como está a loja: estoque, vendas, margem. Sem abrir o sistema.
- **Celular primeiro.** A loja vende pelo celular, então a tela de caixa foi desenhada para toque: grade de produtos, carrinho em folha deslizante, poucos passos até fechar a venda.

## Resultado

A loja parou de contar estoque na mão a cada evento. Venda e estoque ficaram num lugar só, com margem confiável mesmo quando o custo chega depois da venda. O sistema segue em uso diário e eu continuo ajustando a partir do uso real.

## Demonstração

O sistema real é fechado, com login e dados da loja. Para conhecer a interface e as regras de cálculo, fiz uma versão de demonstração com dados de exemplo: demo-inventario.yunilib.com. O código dela está no GitHub.

Na demonstração os dados ficam no navegador de quem visita. Nada é enviado para servidor. Dá para cadastrar produto, registrar venda com desconto e brinde e ver o relatório sem cadastro.

O glossário existe só na demonstração: explica faturamento, custo, margem e os outros termos do relatório com exemplo numérico, para quem visita entender o que cada número quer dizer. No sistema real, quem usa já conhece os termos do dia a dia da loja.

![Tela de vendas da demonstração no celular: grade de produtos com preço, estoque e botão de brinde, com o carrinho e o total embaixo](/images/demo-inventario-pdv.webp)

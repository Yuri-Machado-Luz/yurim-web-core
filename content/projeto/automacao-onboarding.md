---
title: Automação de processos na IBM
description: "Na IBM, redesenhei a integração de novos colaboradores e o tempo caiu de 7 para 3 dias, numa operação de cerca de 1.200 processos por mês."
draft: false
status: arquivado
order: 3
featured: true
role: automação de processo
stack: ["Python", "VBA", "Dados"]
pubDate: 2025-04-30
updatedAt: 2026-12-17
---

Na IBM, onde atuei como Assistente Administrativo em Processos & Automação (dez/2024 a abr/2025), redesenhei a integração de novos colaboradores. O tempo caiu de 7 para 3 dias, numa operação de cerca de 1.200 processos por mês.

## O problema

A integração levava 7 dias. Tinha etapa manual demais e retrabalho entre áreas: a mesma informação era tratada mais de uma vez, e o processo dependia de quem conhecia o caminho.

## Decisões

Primeiro desenhei o processo inteiro e marquei onde ele travava. Automatizar sem isso só acelera o retrabalho.

O arquivamento em massa, que consumia tempo da equipe, passou a rodar por script em Python.

Montei o acompanhamento em Excel/VBA integrado ao sistema de tickets, onde a equipe já trabalhava, em vez de pedir para a equipe adotar outra ferramenta.

Migrei sistemas com validação de dados e deixei os procedimentos escritos (SOPs), para qualquer pessoa da equipe seguir o fluxo sem depender de mim.

Via Selenium, reaproveitei também os sistemas já existentes e, através da aplicação de Desktop, tornei possível atualizar os status de todos os tickets cujo estado era alterado através das demais automações.

## Resultado

As etapas ficaram documentadas e a equipe segue o fluxo sem depender de quem montou a automação.

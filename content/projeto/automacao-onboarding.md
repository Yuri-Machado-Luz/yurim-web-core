---
title: Automação de onboarding
description: "Numa operação administrativa, integrar uma pessoa nova levava 7 dias entre documentos, validações e arquivos espalhados."
draft: false
status: arquivado
order: 3
featured: true
pubDate: 2026-12-16
updatedAt: 2026-12-16
---

**Status:** experiência anterior · **Período:** dez/2024–abr/2025 · **Papel:** processos e automação, em função administrativa

Este case é do meu background operacional, não um projeto de software para cliente: eu trabalhava dentro da operação administrativa de uma grande empresa, responsável pelo onboarding e pelo arquivo de documentações, com cerca de 1.200 processos por mês. Conto de forma anonimizada, sem identificar a empresa nem a operação atendida. É a origem do meu jeito de trabalhar hoje: primeiro o processo, depois a automação.

## O problema

Integrar uma pessoa nova levava 7 dias. O tempo não estava numa etapa só: documentos chegavam, precisavam ser validados por tipo, arquivados com organização por data, nome e tipo, e acompanhados até o fechamento — muito disso manual, com retrabalho quando algo vinha fora do padrão. Com o volume mensal da operação, cada dia de espera virava fila.

## Restrições

- Ambiente corporativo com sistema de tickets e regras próprias: a melhoria precisava caber no fluxo existente, não substituir a operação inteira.
- Documentos de pessoas: validação e organização corretas eram requisito, não detalhe — erro de arquivo vira problema para quem está entrando.
- Sem equipe de desenvolvimento dedicada: a automação tinha que ser construída e mantida por quem estava na operação.

## Decisões

- **Automatizar a parte repetitiva com Python**: extração de arquivos e arquivamento com validação de tipos de documento e organização por data, nome e tipo, em vez de só criar um checklist mais bonito para o trabalho manual continuar igual.
- **Documentar o processo em SOPs** (procedimentos padrão) para as exceções: automação cuida do caminho comum; o manual diz o que fazer quando o documento foge do padrão, sem depender de quem está de plantão.
- **Acompanhar com dashboard onde a equipe já estava** — Excel com VBA compartilhado em nuvem, integrado ao sistema de gestão de tickets — em vez de introduzir uma ferramenta nova que ninguém abriria.
- **Migração de sistemas com validação e reconciliação de dados** no mesmo período, tratando a base como parte do processo: dado estruturado é o que permite automatizar sem medo.

```text
Documentos → Validação automática → Arquivo organizado → Acompanhamento
```

## Resultado

O tempo de onboarding caiu de **7 para 3 dias (−57%)**, com o processo documentado e o acompanhamento visível para a equipe. É um número da operação, medido no trabalho real — e é também o motivo de eu desconfiar de automação que começa pela ferramenta: o ganho veio de mapear onde os dias estavam presos e automatizar exatamente ali.

## Meu papel

Responsável pelo onboarding e pelo arquivo de documentações na operação: mapeei o fluxo, construí a automação em Python, escrevi os SOPs e montei os dashboards de acompanhamento. Não era um cargo de desenvolvimento — era função administrativa com automação, e é assim que eu apresento essa experiência.

## O que faria diferente

Mediria o tempo etapa por etapa desde o primeiro dia, e não só o total: com a quebra por etapa, a priorização do que automatizar deixaria de ser percepção e viraria dado. Também registraria retrabalho e erro de arquivo como indicadores próprios, para provar qualidade além de velocidade.

## Stack e práticas

Python (automação e extração de arquivos) · Excel com VBA · SOPs · mapeamento de processos

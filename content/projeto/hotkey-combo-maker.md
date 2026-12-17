---
title: Atalhos extras sem teclado macro
description: "Os modificadores acumulam por gesto e a letra sai numa tecla virtual livre, sem ocupar combinações do sistema."
status: ativo
draft: false
order: 5
featured: false
role: ferramenta própria
stack: ["AutoHotkey v2", "Windows"]
github: "https://github.com/Yuri-Machado-Luz/tool-autohotkey-macros"
pubDate: 2026-03-17
updatedAt: 2026-12-17
---

Ferramenta própria, em uso diário no meu Windows.

## O problema

Atalho bom acaba rápido: as combinações com Ctrl, Alt e Shift já têm dono nos programas. Teclado com teclas macro resolve, mas eu não tinha um.

## Como funciona

- Shift duas vezes abre o combo.
- Space, Ctrl e Alt acumulam os modificadores, um gesto de cada vez.
- A letra ou o número sai numa tecla virtual de F13 a F23, que o teclado comum não tem. Como nenhum programa usa essas teclas, o atalho fica livre para eu atribuir onde quiser.
- O combo fecha por tempo limite ou com Shift três vezes.

O repositório foi reorganizado em dez/2026: script de uso, versão comentada linha a linha e manual de personalização.

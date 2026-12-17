# Contribuindo

Repositório do meu site pessoal. Correções são bem-vindas. Conteúdo e identidade visual são autorais: ver [`LICENSE`](LICENSE).

## Como rodar

Node.js 22 e pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Sem as variáveis do EmailJS o site roda; o formulário não envia.

## Branches

Trabalho em `development`. `main` é a estável; PR direto para ela só combinando antes.

Não edite `CHANGELOG.md` nem o campo `version` do `package.json`. São gerados pelo semantic-release.

## Onde entra código novo

- Rota: `src/app/[locale]/<rota>/`, textos em `src/i18n/contents/{pt-BR,en}/`
- Componente do site: `src/components/composed/`
- Primitiva reutilizável: `src/components/ui/`
- Lógica ou helper: `src/lib/`; hook: `src/hooks/`
- Post: `content/<formato>/<slug>.md`
- Teste: ao lado do arquivo testado

## Commits

Conventional Commits, sem co-autoria.

```text
feat: adiciona seção de projetos
fix: corrige canonical do blog em inglês
docs: atualiza instruções de desenvolvimento
```

## Antes do PR

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

Mudou interface: confira `/`, `/en` e tela estreita.

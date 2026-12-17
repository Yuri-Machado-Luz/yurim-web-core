# 0004 — semantic-release com development alpha e main estável

Status: substituída pela 0006

## Contexto

Versionamento sem decidir número à mão. Canal separado para trabalho em andamento.

## Decisão

semantic-release a partir dos Conventional Commits. `main` publica `vX.Y.Z`, `development` publica `vX.Y.Z-alpha.N`. Trabalho em `development`. Cada release commita `CHANGELOG.md` e `package.json` na branch.

## Consequências

- `feat:` gera minor, `fix:` gera patch, `BREAKING CHANGE:` gera major.
- As branches divergem em `CHANGELOG.md` e `package.json`. Promoção é merge com resolução a favor da estável, depois merge de volta para `development`.
- Esses arquivos não são editados à mão.

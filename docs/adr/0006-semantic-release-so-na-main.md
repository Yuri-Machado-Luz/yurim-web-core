# 0006 — semantic-release só na main

Status: aceita. Substitui a 0004.

## Contexto

A development publicava prerelease alpha (`vX.Y.Z-alpha.N`). Número assim não é o versionamento que quero mostrar.

## Decisão

Release só na `main`, semver limpo (`vX.Y.Z`). A `development` acumula o trabalho sem gerar versão. Na promoção, merge de `development` em `main` e o semantic-release calcula o próximo número pelos commits desde a última tag. Depois, merge de `main` de volta em `development`.

## Consequências

- `feat:` gera minor, `fix:` gera patch, `BREAKING CHANGE:` gera major. Os demais tipos não geram versão.
- Sem número duplicado: só a main versiona.
- `CHANGELOG.md` e `package.json` não são editados à mão.

/**
 * @type {import('semantic-release').GlobalConfig}
 */
const config = {
  repositoryUrl: "https://github.com/Yuri-Machado-Luz/yurim-web-core",
  tagFormat: "v${version}",
  // Release só na main, semver limpo. A development acumula o trabalho
  // sem gerar versão; a promoção para a main gera o próximo número.
  branches: ["main"],
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        // Regras explícitas: só feat/fix/perf/revert geram versão.
        // docs, chore, style, refactor, test, build e ci não geram release.
        releaseRules: [
          { breaking: true, release: "major" },
          { type: "feat", release: "minor" },
          { type: "fix", release: "patch" },
          { type: "perf", release: "patch" },
          { type: "revert", release: "patch" },
          { type: "docs", release: false },
          { type: "chore", release: false },
          { type: "style", release: false },
          { type: "refactor", release: false },
          { type: "test", release: false },
          { type: "build", release: false },
          { type: "ci", release: false },
        ],
      },
    ],
    "@semantic-release/release-notes-generator",
    [
      "@semantic-release/changelog",
      {
        changelogFile: "CHANGELOG.md",
      },
    ],
    [
      "@semantic-release/npm",
      {
        npmPublish: false,
      },
    ],
    [
      "@semantic-release/github",
      {
        // Sem comentários automáticos em PRs e issues a cada release.
        successComment: false,
        failComment: false,
        releasedLabels: false,
      },
    ],
    [
      "@semantic-release/git",
      {
        assets: ["CHANGELOG.md", "package.json"],
        message:
          "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}",
      },
    ],
  ],
};

export default config;

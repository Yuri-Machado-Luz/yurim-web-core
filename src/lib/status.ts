// Cor de status igual em card e case. Ativo fora do vermelho de erro.
export function statusBadgeClassName(statusKey?: string): string {
  switch (statusKey) {
    case "active":
      return "border-[color-mix(in_srgb,var(--tone-success)_55%,transparent)] text-[var(--tone-success)]";
    case "beta":
    case "inDevelopment":
      return "border-[color-mix(in_srgb,var(--tone-caution)_55%,transparent)] text-[var(--tone-caution)]";
    case "outdated":
    case "archived":
      return "border-border text-muted-foreground";
    default:
      return "border-border text-foreground";
  }
}

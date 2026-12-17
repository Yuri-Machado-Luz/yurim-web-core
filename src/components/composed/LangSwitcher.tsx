"use client";

import { useLocale } from "next-intl";

import Link from "next/link";

import { getPathname, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LangSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const isPt = locale === "pt-BR";

  // getPathname respeita localePrefix "as-needed": voltar para pt-BR
  // gera a rota sem prefixo, sem o hop 307 de /pt-BR/*.
  const hrefPt = getPathname({ href: pathname, locale: "pt-BR" });
  const hrefEn = getPathname({ href: pathname, locale: "en" });

  const item =
    "inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm tracking-wide";
  const current = "text-foreground font-semibold";
  const other = "text-muted-foreground hover:text-foreground font-medium";

  return (
    <div className="flex items-center" aria-label="Idioma / Language">
      {isPt ? (
        <span className={cn(item, current)} aria-current="true">
          PT
        </span>
      ) : (
        <Link
          href={hrefPt}
          className={cn(item, other)}
          aria-label="Mudar para Português"
        >
          PT
        </Link>
      )}
      <span className="text-border" aria-hidden>
        |
      </span>
      {!isPt ? (
        <span className={cn(item, current)} aria-current="true">
          EN
        </span>
      ) : (
        <Link
          href={hrefEn}
          className={cn(item, other)}
          aria-label="Switch to English"
        >
          EN
        </Link>
      )}
    </div>
  );
}

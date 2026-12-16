"use client";

import { useTranslations } from "next-intl";

import { SocialLinks } from "./SocialLinks";
import { Link } from "@/i18n/navigation";
import { breakPoints, cn } from "@/lib/utils";
import { SITE } from "@/meta";

const FOOTER_NAV = [
  { key: "home", href: "/" },
  { key: "about", href: "/sobre" },
  { key: "projects", href: "/projetos" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contato" },
] as const;

export function Footer() {
  const t = useTranslations("shared.footer");
  const nav = useTranslations("shared.navigation");
  const year = new Date().getFullYear();
  const blogNote = t("blogNote");

  return (
    <footer className="border-border/60 bg-background/80 relative z-[1] border-t py-8 backdrop-blur-md md:py-10">
      <div
        className={cn(
          "mx-auto grid w-full grid-cols-1 gap-8 px-6",
          "sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-6",
          "transition-[max-width] duration-300 ease-out",
          breakPoints,
        )}
      >
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <p className="text-foreground/90 text-sm font-medium">
            {SITE.author}
          </p>
          <p className="text-muted-foreground text-sm">{t("availability")}</p>
          <p className="text-muted-foreground text-sm">{t("location")}</p>
          <a
            href={`mailto:${SITE.social.email}`}
            className="text-muted-foreground hover:text-foreground text-sm underline-offset-4 transition-colors duration-300 ease-out hover:underline"
          >
            {SITE.social.email}
          </a>
        </div>

        <nav
          aria-label={t("navLabel")}
          className="flex flex-col items-center gap-1 sm:items-start"
        >
          {FOOTER_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center text-sm underline-offset-4 transition-colors duration-300 ease-out hover:underline"
            >
              {nav(item.key)}
            </Link>
          ))}
          <Link
            href="/blog/changelog"
            className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center text-sm underline-offset-4 transition-colors duration-300 ease-out hover:underline"
          >
            {t("changelog")}
          </Link>
          {blogNote ? (
            <p className="text-muted-foreground mt-1 max-w-56 text-center text-xs leading-relaxed sm:text-left">
              {blogNote}
            </p>
          ) : null}
        </nav>

        <div className="flex flex-col items-center gap-3 sm:items-end">
          <SocialLinks
            size="sm"
            showLabels
            ariaLabel={t("socialLabel")}
            emailLabel={t("emailLabel")}
          />
          <p className="text-muted-foreground text-center text-sm sm:text-right">
            © {year} {SITE.author}. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}

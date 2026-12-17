"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { SocialLinks } from "./SocialLinks";
import { Link, usePathname } from "@/i18n/navigation";
import { breakPoints, cn, containerPadding } from "@/lib/utils";
import { SITE } from "@/meta";

export function Footer() {
  const reduceMotion = useReducedMotion();
  const t = useTranslations("shared.footer");
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const hideSocial = pathname === "/contato";
  const isContact = hideSocial;

  return (
    <footer
      className={cn(
        "border-border/60 relative z-[1] border-t",
        "bg-background/80 backdrop-blur-md",
        isContact ? "py-4 md:py-5" : "py-8 md:py-10",
      )}
    >
      <motion.div
        initial={reduceMotion ? false : { y: 16, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex w-full flex-col items-center justify-between",
          containerPadding,
          "sm:flex-row sm:items-center",
          isContact ? "gap-3" : "gap-6",
          breakPoints,
        )}
      >
        <p className="text-muted-foreground text-center text-sm sm:text-left">
          <span className="text-foreground/90 pr-1 font-medium">
            {SITE.author}
          </span>
          <span>
            © {year}. {t("rights")}
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-end">
          <a
            href={`mailto:${SITE.social.email}`}
            className="text-foreground inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:underline motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {SITE.social.email}
          </a>
          <a
            href="/downloads/curriculo-yuri-machado.pdf"
            download
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center text-sm underline-offset-4 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:underline motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {t("resume")}
          </a>
          <Link
            href="/agora"
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center text-sm underline-offset-4 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:underline motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {t("now")}
          </Link>
          <Link
            href="/blog/changelog"
            className="text-muted-foreground/70 hover:text-foreground inline-flex min-h-11 items-center text-xs underline-offset-4 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:underline motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {t("changelog")}
          </Link>
          <SocialLinks size="sm" className={cn(hideSocial && "hidden")} />
        </div>
      </motion.div>
    </footer>
  );
}

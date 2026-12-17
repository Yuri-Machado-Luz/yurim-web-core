import { Button } from "@/components/ui/button";

import { Icon } from "./Icons";
import { SITE } from "@/meta";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  showEmail?: boolean;
  size?: "sm" | "4xl";
  className?: string;
  showLabels?: boolean;
};

export function SocialLinks({
  showEmail = false,
  size = "4xl",
  className,
  showLabels = false,
}: SocialLinksProps) {
  const iconClass = size === "sm" ? "size-3.5" : "h-6 w-6";

  return (
    <nav className={cn("flex flex-wrap gap-3", className)} aria-label="Social">
      <Button
        asChild
        variant="outline"
        size={size}
        className={
          size === "sm" ? "min-h-11 min-w-11" : "h-11 px-4 sm:h-14 sm:px-5"
        }
      >
        <a
          href={SITE.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Icon name="github" className={iconClass} />
          {showLabels ? " GitHub" : null}
        </a>
      </Button>
      <Button
        asChild
        variant="outline"
        size={size}
        className={
          size === "sm" ? "min-h-11 min-w-11" : "h-11 px-4 sm:h-14 sm:px-5"
        }
      >
        <a
          href={SITE.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Icon name="linkedin" className={iconClass} />
          {showLabels ? " LinkedIn" : null}
        </a>
      </Button>
      {showEmail ? (
        <Button
          asChild
          variant="outline"
          size={size}
          className={
            size === "sm" ? "min-h-11 min-w-11" : "h-11 px-4 sm:h-14 sm:px-5"
          }
        >
          <a href={`mailto:${SITE.social.email}`} aria-label="E-mail">
            <Icon name="gmail" className={iconClass} />
            {showLabels ? " E-mail" : null}
          </a>
        </Button>
      ) : null}
    </nav>
  );
}

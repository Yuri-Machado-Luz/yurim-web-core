import { Button } from "@/components/ui";

import { Icon } from "./Icons";
import { SITE } from "@/meta";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  showEmail?: boolean;
  size?: "sm" | "4xl";
  className?: string;
  showLabels?: boolean;
  ariaLabel?: string;
  emailLabel?: string;
};

export function SocialLinks({
  showEmail = false,
  size = "4xl",
  className,
  showLabels = false,
  ariaLabel = "Social",
  emailLabel = "E-mail",
}: SocialLinksProps) {
  const iconClass = size === "sm" ? "size-3.5" : "h-6 w-6";

  return (
    <nav
      className={cn("flex flex-wrap gap-3", className)}
      aria-label={ariaLabel}
    >
      <Button
        asChild
        variant="outline"
        size={size}
        className={size === "sm" ? undefined : "px-5"}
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
        className={size === "sm" ? undefined : "px-5"}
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
          className={size === "sm" ? undefined : "px-5"}
        >
          <a href={`mailto:${SITE.social.email}`} aria-label={emailLabel}>
            <Icon name="gmail" className={iconClass} />
            {showLabels ? ` ${emailLabel}` : null}
          </a>
        </Button>
      ) : null}
    </nav>
  );
}

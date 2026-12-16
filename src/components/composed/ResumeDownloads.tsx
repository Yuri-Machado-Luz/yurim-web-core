import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const RESUME_BASE = "/downloads/curriculo-yuri-machado";

export type ResumeDownloadsLabels = {
  navLabel: string;
  heading: string;
  pdf: string;
  docx: string;
  json: string;
  yaml: string;
};

type ResumeDownloadsProps = {
  labels: ResumeDownloadsLabels;
  className?: string;
  size?: "sm" | "default";
};

/**
 * PDF em destaque (é o formato que recrutador abre); DOCX como
 * alternativa e JSON/YAML como formatos secundários, menores.
 */
export function ResumeDownloads({
  labels,
  className,
  size = "sm",
}: ResumeDownloadsProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-foreground text-sm font-medium">{labels.heading}</p>
      <nav
        className="flex flex-wrap items-center gap-2"
        aria-label={labels.navLabel}
      >
        <Button asChild variant="default" size={size} className="min-h-11">
          <a
            href={`${RESUME_BASE}.pdf`}
            download
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.pdf}
          >
            <Download className="size-3.5" />
            PDF
          </a>
        </Button>
        <Button asChild variant="outline" size={size} className="min-h-11">
          <a
            href={`${RESUME_BASE}.docx`}
            download
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.docx}
          >
            <Download className="size-3.5" />
            DOCX
          </a>
        </Button>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground min-h-11"
        >
          <a
            href={`${RESUME_BASE}.json`}
            download
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.json}
          >
            JSON
          </a>
        </Button>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground min-h-11"
        >
          <a
            href={`${RESUME_BASE}.yaml`}
            download
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.yaml}
          >
            YAML
          </a>
        </Button>
      </nav>
    </div>
  );
}

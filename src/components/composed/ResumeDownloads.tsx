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
  otherFormats: string;
};

type ResumeDownloadsProps = {
  labels: ResumeDownloadsLabels;
  className?: string;
  size?: "sm" | "default";
};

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
        <details className="group">
          <summary className="text-muted-foreground hover:text-foreground inline-flex min-h-11 cursor-pointer items-center px-2 text-sm underline-offset-4 hover:underline">
            {labels.otherFormats}
          </summary>
          <div className="mt-2 flex flex-wrap items-center gap-2">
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
          </div>
        </details>
      </nav>
    </div>
  );
}

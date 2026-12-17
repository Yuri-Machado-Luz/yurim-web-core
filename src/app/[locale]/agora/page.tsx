import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { FadeIn } from "@/components/composed/motion/FadeIn";
import { PageHeader } from "@/components/composed/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { createPageMetadata, type LocalePageProps } from "@/meta";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "agora", { path: "/agora" });
}

export default async function AgoraPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const copy = await getTranslations({ locale, namespace: "agora" });
  const items = copy.raw("items") as string[];

  return (
    <div className="flex flex-col gap-10">
      <FadeIn>
        <PageHeader
          title={copy("title")}
          description={copy("description")}
          className="pt-12 md:pt-16"
        />
      </FadeIn>
      <FadeIn delay={0.1}>
        <ul className="border-border flex max-w-2xl flex-col divide-y border-y">
          {items.map((item) => (
            <li
              key={item}
              className="text-foreground py-4 text-base md:text-lg"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground mt-6 text-sm">{copy("updated")}</p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/contato">{copy("contact")}</Link>
        </Button>
      </FadeIn>
    </div>
  );
}

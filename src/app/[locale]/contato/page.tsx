import { Mail, MapPin } from "lucide-react";
import { Suspense } from "react";
import type { Metadata } from "next";

import { ContactFormSection } from "@/components/composed/ContactFormSection";
import { Icon } from "@/components/composed/Icons";
import { PageHeader } from "@/components/composed/PageHeader";
import { SocialLinks } from "@/components/composed/SocialLinks";
import { FadeIn } from "@/components/composed/motion/FadeIn";
import { createPageMetadata, SITE, type LocalePageProps } from "@/meta";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "contact", {
    og: "contato",
    path: "/contato",
    descriptionKey: "lead",
  });
}

export default async function ContactPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const contact = await getTranslations({ locale, namespace: "contact" });

  const whatsappMessage = encodeURIComponent(contact("whatsappMessage"));
  const whatsappHref = `https://wa.me/${SITE.social.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="flex flex-1 flex-col justify-center gap-4 py-2 md:gap-5 md:py-0 lg:gap-6">
      <FadeIn>
        <PageHeader
          title={contact("title")}
          description={contact("lead")}
          className="gap-1.5 pt-12 md:pt-16 [&_h1]:text-3xl md:[&_h1]:text-4xl [&_p]:text-base"
        />
      </FadeIn>

      <div className="grid flex-1 grid-cols-1 items-start gap-5 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:gap-10">
        <FadeIn delay={0.1} className="flex min-h-0 flex-col gap-2.5">
          <h2 className="text-foreground text-lg font-semibold">
            {contact("formTitle")}
          </h2>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="surface-glass border-border/60 flex w-full animate-pulse flex-col gap-2.5 rounded-2xl border p-4 motion-reduce:animate-none sm:p-5"
              >
                <div className="bg-muted h-11 rounded-3xl" />
                <div className="bg-muted h-11 rounded-3xl" />
                <div className="bg-muted h-11 rounded-3xl" />
                <div className="bg-muted h-24 rounded-3xl" />
                <div className="bg-muted h-11 w-32 self-center rounded-3xl" />
              </div>
            }
          >
            <ContactFormSection
              compact
              labels={{
                name: contact("form.name"),
                type: contact("form.type"),
                typeOptions: {
                  job: contact("form.typeOptions.job"),
                  project: contact("form.typeOptions.project"),
                  other: contact("form.typeOptions.other"),
                },
                errors: {
                  name: contact("form.errors.name"),
                  email: contact("form.errors.email"),
                  type: contact("form.errors.type"),
                  message: contact("form.errors.message"),
                },
                email: contact("form.email"),
                message: contact("form.message"),
                submit: contact("form.submit"),
                success: contact("success"),
                error: contact("error"),
                namePlaceholder: contact("form.namePlaceholder"),
                emailPlaceholder: contact("form.emailPlaceholder"),
                messagePlaceholder: contact("form.messagePlaceholder"),
                privacy: contact("form.privacy"),
              }}
            />
          </Suspense>
        </FadeIn>
        <FadeIn delay={0.18} className="flex flex-col gap-4 md:gap-5">
          <section className="flex flex-col gap-2.5">
            <h2 className="text-foreground text-lg font-semibold">
              {contact("infoTitle")}
            </h2>
            <ul className="flex flex-col gap-2">
              <li>
                <FadeIn delay={0.26}>
                  <a
                    href={`mailto:${SITE.social.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-glass surface-row card-glow-subtle group !p-3 transition-[transform,background-color] duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Mail className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100" />
                    <span className="min-w-0 flex-1">
                      <span className="field-label block text-xs">
                        {contact("emailLabel")}
                      </span>
                      <span className="text-foreground block text-sm font-medium">
                        {SITE.social.email}
                      </span>
                    </span>
                  </a>
                </FadeIn>
              </li>
              <li>
                <FadeIn delay={0.34}>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-glass surface-row card-glow-subtle group !p-3 transition-[transform,background-color] duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Icon
                      name="whatsapp"
                      className="text-muted-foreground group-hover:text-foreground size-4 transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="field-label block text-xs">
                        {contact("whatsappLabel")}
                      </span>
                      <span className="text-foreground block text-sm font-medium">
                        {SITE.social.phone}
                      </span>
                    </span>
                  </a>
                </FadeIn>
              </li>
              <li>
                <FadeIn delay={0.42}>
                  <address className="border-border/60 flex items-center gap-3 rounded-xl border border-dashed p-3 not-italic">
                    <MapPin className="text-muted-foreground size-4 shrink-0" />
                    <span>
                      <span className="field-label block text-xs">
                        {contact("locationLabel")}
                      </span>
                      <span className="text-foreground block text-sm font-medium">
                        {contact("location")}
                      </span>
                    </span>
                  </address>
                </FadeIn>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-foreground text-lg font-semibold">
              {contact("socialTitle")}
            </h2>
            <SocialLinks size="sm" showLabels className="mt-0.5" />
          </section>
        </FadeIn>
      </div>
    </div>
  );
}

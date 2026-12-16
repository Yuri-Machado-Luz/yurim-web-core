import { ArrowRight, Check, Download, Mail, MapPin, X } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ContactFormSection,
  Icon,
  PageHeader,
  ServicesList,
  SocialLinks,
} from "@/components/composed";
import { FadeIn } from "@/components/composed/motion";
import { Link } from "@/i18n/navigation";
import { createPageMetadata, SITE, type LocalePageProps } from "@/meta";
import { getTranslations } from "next-intl/server";

type Service = {
  slug: string;
  title: string;
  body: string;
  specs: string[];
};

type Step = { title: string; body: string };
type FaqItem = { question: string; answer: string };

const RESUME_PDF = "/downloads/curriculo-yuri-machado.pdf";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  return createPageMetadata(params, "contact", {
    og: "contato",
    path: "/contato",
  });
}

export default async function ContactPage({ params }: LocalePageProps) {
  const { locale } = await params;
  const [contact, services, shared] = await Promise.all([
    getTranslations({ locale, namespace: "contact" }),
    getTranslations({ locale, namespace: "services" }),
    getTranslations({ locale, namespace: "shared" }),
  ]);

  const whatsappMessage = encodeURIComponent(contact("whatsappMessage"));
  const whatsappHref = `https://wa.me/${SITE.social.whatsapp}?text=${whatsappMessage}`;

  const serviceItems = services.raw("items") as Service[];
  const steps = services.raw("process.steps") as Step[];
  const fit = services.raw("qualification.fit") as string[];
  const notFit = services.raw("qualification.notFit") as string[];
  const faqItems = contact.raw("faq.items") as FaqItem[];

  const formLabels = {
    name: contact("form.name"),
    email: contact("form.email"),
    type: contact("form.type"),
    typeOptions: {
      job: contact("form.typeOptions.job"),
      project: contact("form.typeOptions.project"),
      other: contact("form.typeOptions.other"),
    },
    message: contact("form.message"),
    submit: contact("form.submit"),
    success: contact("success"),
    error: contact("error"),
    namePlaceholder: contact("form.namePlaceholder"),
    emailPlaceholder: contact("form.emailPlaceholder"),
    messagePlaceholder: contact("form.messagePlaceholder"),
    privacy: contact("form.privacy"),
    errors: {
      name: contact("form.errors.name"),
      email: contact("form.errors.email"),
      type: contact("form.errors.type"),
      message: contact("form.errors.message"),
    },
  };

  const linkClass =
    "text-primary-text inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 transition-colors duration-300 ease-out hover:underline";
  const secondaryLinkClass =
    "text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 transition-colors duration-300 ease-out hover:underline";

  return (
    <div className="flex flex-1 flex-col gap-12 py-2 md:gap-16">
      <FadeIn>
        <PageHeader
          title={contact("title")}
          description={contact("lead")}
          className="gap-2 pt-12 md:pt-16 [&_h1]:text-3xl md:[&_h1]:text-4xl [&_p]:max-w-3xl [&_p]:text-base"
        />
        <p className="text-muted-foreground mt-4 flex items-start gap-2 text-sm">
          <span
            aria-hidden
            className="bg-primary-text mt-1.5 size-2 shrink-0 rounded-full"
          />
          {contact("availability")}
        </p>
      </FadeIn>

      <section
        aria-label={contact("title")}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8"
      >
        <article className="surface-glass card-glow-subtle border-border/60 flex flex-col gap-3 rounded-2xl border p-5 sm:p-6">
          <h2 className="font-heading text-foreground text-2xl font-semibold tracking-tight">
            {contact("paths.job.title")}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {contact("paths.job.body")}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-2">
            <a href={RESUME_PDF} download className={linkClass}>
              <Download aria-hidden className="size-4" />
              {contact("paths.job.cv")}
            </a>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryLinkClass}
            >
              {contact("paths.job.linkedin")}
            </a>
            <Link
              href="/contato?tipo=vaga#contact-form"
              className={secondaryLinkClass}
            >
              {contact("paths.job.cta")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </article>

        <article className="surface-glass card-glow-subtle border-border/60 flex flex-col gap-3 rounded-2xl border p-5 sm:p-6">
          <h2 className="font-heading text-foreground text-2xl font-semibold tracking-tight">
            {contact("paths.project.title")}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {contact("paths.project.body")}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-2">
            <Link
              href="/contato?tipo=projeto#contact-form"
              className={linkClass}
            >
              {contact("paths.project.cta")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a href="#services" className={secondaryLinkClass}>
              {contact("paths.project.services")}
            </a>
          </div>
        </article>
      </section>

      <section id="services" className="scroll-mt-24">
        <h2 className="font-heading text-foreground text-3xl font-semibold tracking-tight">
          {services("title")}
        </h2>
        <p className="text-muted-foreground mt-2 max-w-3xl leading-relaxed">
          {services("intro")}
        </p>
        <ServicesList
          items={serviceItems}
          specsHeading={services("specsHeading")}
          ctaLabel={services("cta")}
          headingLevel={3}
        />
      </section>

      <section id="process" className="scroll-mt-24">
        <h2 className="font-heading text-foreground text-3xl font-semibold tracking-tight">
          {services("process.title")}
        </h2>
        <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-border/60 flex flex-col gap-2 border-t pt-4"
            >
              <span className="text-primary-text font-mono text-sm font-medium">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-foreground text-lg font-semibold">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-foreground text-2xl font-semibold tracking-tight">
            {services("qualification.fitTitle")}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {fit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="text-primary-text mt-0.5 size-4 shrink-0"
                />
                <span className="text-muted-foreground leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-foreground text-2xl font-semibold tracking-tight">
            {services("qualification.notFitTitle")}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {notFit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <X
                  aria-hidden
                  className="text-muted-foreground mt-0.5 size-4 shrink-0"
                />
                <span className="text-muted-foreground leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24">
        <h2 className="font-heading text-foreground text-3xl font-semibold tracking-tight">
          {contact("faq.title")}
        </h2>
        <div className="mt-4 flex flex-col">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group border-border/60 border-b"
            >
              <summary className="text-foreground hover:text-primary-text flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium transition-colors duration-300 ease-out [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="text-muted-foreground shrink-0 transition-transform duration-300 ease-out group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-muted-foreground max-w-3xl pb-4 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="contact-form"
        className="grid scroll-mt-24 grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10"
      >
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-foreground text-3xl font-semibold tracking-tight">
            {contact("formTitle")}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {contact("responseExpectation")}
          </p>
          <Suspense fallback={<div className="min-h-96" aria-hidden="true" />}>
            <ContactFormSection compact labels={formLabels} />
          </Suspense>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-foreground text-3xl font-semibold tracking-tight">
            {contact("directTitle")}
          </h2>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={`mailto:${SITE.social.email}`}
                className="surface-glass surface-row card-glow-subtle !p-3"
              >
                <Mail className="text-muted-foreground size-4 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="field-label block text-xs">
                    {contact("emailLabel")}
                  </span>
                  <span className="text-foreground block text-sm font-medium break-all">
                    {SITE.social.email}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-glass surface-row card-glow-subtle !p-3"
              >
                <Icon
                  name="whatsapp"
                  className="text-muted-foreground size-4"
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
            </li>
            <li>
              <address className="surface-glass surface-tint card-glow-subtle flex items-center gap-3 !p-3 not-italic">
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
            </li>
          </ul>
          <SocialLinks
            size="sm"
            showLabels
            ariaLabel={shared("footer.socialLabel")}
            emailLabel={contact("emailLabel")}
            className="mt-0.5"
          />
        </div>
      </section>
    </div>
  );
}

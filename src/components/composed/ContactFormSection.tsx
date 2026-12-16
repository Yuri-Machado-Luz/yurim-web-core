"use client";

import { useSearchParams } from "next/navigation";

import {
  ContactForm,
  type ContactFormLabels,
  type ContactFormValues,
  type ContactType,
} from "./ContactForm";

type ContactFormSectionProps = {
  labels: ContactFormLabels;
  compact?: boolean;
  defaultType?: ContactType;
};

// Rótulo em português no e-mail que chega para o Yuri, independente
// do idioma em que a pessoa preencheu o formulário.
const TYPE_LABELS: Record<ContactType, string> = {
  job: "vaga",
  project: "projeto",
  other: "outro",
};

async function handleContactSubmit(values: ContactFormValues) {
  if (values._hp) return;

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Email service is not configured");
    }
    console.info("[contact] EmailJS keys missing — dry-run", {
      name: values.name,
      email: values.email,
      type: values.type,
    });
    return;
  }

  const emailjs = await import("@emailjs/browser");
  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: values.name,
      from_email: values.email,
      reply_to: values.email,
      contact_type: TYPE_LABELS[values.type],
      subject: `Contato pelo site — ${TYPE_LABELS[values.type]}`,
      // O tipo também vai no corpo: se o template do EmailJS ainda
      // não usar {{contact_type}}/{{subject}}, nada se perde.
      message: `[Assunto: ${TYPE_LABELS[values.type]}]\n\n${values.message}`,
    },
    { publicKey },
  );
}

function typeFromQuery(value: string | null): ContactType | undefined {
  if (value === "vaga" || value === "job") return "job";
  if (value === "projeto" || value === "project") return "project";
  return undefined;
}

export function ContactFormSection({
  labels,
  compact,
  defaultType,
}: ContactFormSectionProps) {
  // ?tipo=vaga|projeto pré-seleciona o assunto sem tirar a página
  // do prerender estático (quem lê a query é o cliente).
  const searchParams = useSearchParams();
  const type = defaultType ?? typeFromQuery(searchParams.get("tipo"));

  return (
    <ContactForm
      key={type ?? "other"}
      labels={labels}
      compact={compact}
      defaultType={type}
      onSubmit={handleContactSubmit}
    />
  );
}

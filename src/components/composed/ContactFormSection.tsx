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

async function handleContactSubmit(values: ContactFormValues) {
  const response = await fetch("/api/contato", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error("Contact request failed");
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

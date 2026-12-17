"use client";

import {
  ContactForm,
  type ContactFormLabels,
  type ContactFormValues,
} from "./ContactForm";

type ContactFormSectionProps = {
  labels: ContactFormLabels;
  compact?: boolean;
};

async function handleContactSubmit(values: ContactFormValues) {
  // O envio sai pelo endpoint próprio (src/app/api/contato), que
  // chama o EmailJS do servidor. Assim as chaves não vão no bundle
  // do browser e uma recusa do EmailJS fica registrada no log.
  const response = await fetch("/api/contato", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...values, type: "other" }),
  });
  if (!response.ok) throw new Error("Contact request failed");
}

export function ContactFormSection({
  labels,
  compact,
}: ContactFormSectionProps) {
  return (
    <ContactForm
      labels={labels}
      compact={compact}
      onSubmit={handleContactSubmit}
    />
  );
}

import { z } from "zod";

/**
 * Schema único do formulário de contato, compartilhado entre o
 * cliente (react-hook-form) e o endpoint POST /api/contato.
 * As mensagens são injetáveis para o formulário exibir os erros
 * no idioma da página; no servidor só os campos importam.
 */

export const CONTACT_TYPES = ["job", "project", "other"] as const;
export type ContactType = (typeof CONTACT_TYPES)[number];

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

export type ContactErrorMessages = {
  name: string;
  email: string;
  type: string;
  message: string;
  tooLong?: string;
};

const DEFAULT_ERRORS: ContactErrorMessages = {
  name: "Informe seu nome (pelo menos 2 letras).",
  email: "Informe um e-mail válido para eu conseguir responder.",
  type: "Escolha o assunto da mensagem.",
  message: "Escreva um pouco mais (pelo menos 10 caracteres).",
  tooLong: "Texto longo demais. Encurte um pouco e tente de novo.",
};

export function createContactSchema(
  errors: ContactErrorMessages = DEFAULT_ERRORS,
) {
  const tooLong = errors.tooLong ?? DEFAULT_ERRORS.tooLong;
  return z.object({
    name: z
      .string()
      .trim()
      .min(CONTACT_LIMITS.name.min, errors.name)
      .max(CONTACT_LIMITS.name.max, tooLong),
    email: z
      .string()
      .trim()
      .max(CONTACT_LIMITS.email.max, errors.email)
      .pipe(z.email(errors.email)),
    type: z.enum(CONTACT_TYPES, { message: errors.type }),
    message: z
      .string()
      .trim()
      .min(CONTACT_LIMITS.message.min, errors.message)
      .max(CONTACT_LIMITS.message.max, tooLong),
    // Honeypot: campo invisível que só bot preenche. Não rejeita
    // aqui — quem decide é o servidor, respondendo sucesso falso
    // sem enviar nada, para não ensinar o bot a contornar.
    _hp: z.string().max(200).optional(),
  });
}

export const contactSchema = createContactSchema();

export type ContactFormValues = z.infer<typeof contactSchema>;

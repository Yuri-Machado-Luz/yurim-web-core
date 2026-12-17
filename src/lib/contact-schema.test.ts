import { describe, expect, it } from "vitest";

import {
  CONTACT_LIMITS,
  CONTACT_TYPES,
  contactSchema,
  createContactSchema,
} from "./contact-schema";

const valid = {
  name: "Maria Silva",
  email: "maria@example.com",
  type: "project",
  message: "Olá, queria um orçamento para um site.",
};

function parse(overrides: Record<string, unknown> = {}) {
  return contactSchema.safeParse({ ...valid, ...overrides });
}

function messagesFor(
  result: ReturnType<typeof parse>,
  field: string,
): string[] {
  if (result.success) return [];
  return result.error.issues
    .filter((issue) => issue.path[0] === field)
    .map((issue) => issue.message);
}

describe("contactSchema", () => {
  it("aceita payload válido para cada tipo de contato", () => {
    for (const type of CONTACT_TYPES) {
      expect(parse({ type }).success).toBe(true);
    }
  });

  it("aplica trim em nome, e-mail e mensagem", () => {
    const result = parse({
      name: "  Maria Silva  ",
      email: "  maria@example.com ",
      message: "  Olá, queria um orçamento para um site.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Maria Silva");
      expect(result.data.email).toBe("maria@example.com");
      expect(result.data.message).toBe(
        "Olá, queria um orçamento para um site.",
      );
    }
  });

  it("descarta chaves desconhecidas em vez de rejeitar o payload", () => {
    const result = parse({ admin: true });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).not.toHaveProperty("admin");
    }
  });

  describe("nome", () => {
    it("rejeita nome com menos de 2 caracteres (após trim)", () => {
      for (const name of ["", "A", " A ", "   "]) {
        const result = parse({ name });
        expect(result.success).toBe(false);
        expect(messagesFor(result, "name")).toContain(
          "Informe seu nome (pelo menos 2 letras).",
        );
      }
      expect(parse({ name: "Al" }).success).toBe(true);
    });

    it("aceita até o limite máximo e rejeita acima dele", () => {
      expect(parse({ name: "a".repeat(CONTACT_LIMITS.name.max) }).success).toBe(
        true,
      );

      const result = parse({ name: "a".repeat(CONTACT_LIMITS.name.max + 1) });
      expect(result.success).toBe(false);
      expect(messagesFor(result, "name")).toContain(
        "Texto longo demais. Encurte um pouco e tente de novo.",
      );
    });
  });

  describe("e-mail", () => {
    it("rejeita formatos inválidos", () => {
      for (const email of ["", "maria", "maria@", "@example.com", "a@b"]) {
        const result = parse({ email });
        expect(result.success).toBe(false);
        expect(messagesFor(result, "email")).toContain(
          "Informe um e-mail válido para eu conseguir responder.",
        );
      }
    });

    it("aceita até 254 caracteres e rejeita acima", () => {
      const atLimit = `${"a".repeat(242)}@example.com`;
      expect(atLimit).toHaveLength(CONTACT_LIMITS.email.max);
      expect(parse({ email: atLimit }).success).toBe(true);
      expect(parse({ email: `a${atLimit}` }).success).toBe(false);
    });
  });

  describe("tipo", () => {
    it("rejeita tipo fora do enum e tipo ausente", () => {
      const result = parse({ type: "spam" });
      expect(result.success).toBe(false);
      expect(messagesFor(result, "type")).toContain(
        "Escolha o assunto da mensagem.",
      );

      expect(parse({ type: undefined }).success).toBe(false);
    });
  });

  describe("mensagem", () => {
    it("exige pelo menos 10 caracteres (após trim)", () => {
      expect(parse({ message: "a".repeat(9) }).success).toBe(false);
      expect(parse({ message: `  ${"a".repeat(9)}  ` }).success).toBe(false);
      expect(parse({ message: "a".repeat(10) }).success).toBe(true);

      const result = parse({ message: "curta" });
      expect(messagesFor(result, "message")).toContain(
        "Escreva um pouco mais (pelo menos 10 caracteres).",
      );
    });

    it("aceita até o limite máximo e rejeita acima dele", () => {
      expect(
        parse({ message: "a".repeat(CONTACT_LIMITS.message.max) }).success,
      ).toBe(true);
      expect(
        parse({ message: "a".repeat(CONTACT_LIMITS.message.max + 1) }).success,
      ).toBe(false);
    });
  });

  describe("honeypot (_hp)", () => {
    it("é opcional e não rejeita quando preenchido (decisão do servidor)", () => {
      expect(parse().success).toBe(true);
      expect(parse({ _hp: "" }).success).toBe(true);
      expect(parse({ _hp: "http://spam.example" }).success).toBe(true);
    });

    it("rejeita honeypot absurdamente longo", () => {
      expect(parse({ _hp: "a".repeat(200) }).success).toBe(true);
      expect(parse({ _hp: "a".repeat(201) }).success).toBe(false);
    });
  });
});

describe("createContactSchema", () => {
  it("usa as mensagens injetadas (ex.: formulário em inglês)", () => {
    const schema = createContactSchema({
      name: "Please enter your name.",
      email: "Please enter a valid email.",
      type: "Please choose a subject.",
      message: "Please write a bit more.",
      tooLong: "That is too long.",
    });

    const result = schema.safeParse({
      name: "A",
      email: "nope",
      type: "spam",
      message: "short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message);
      expect(messages).toEqual(
        expect.arrayContaining([
          "Please enter your name.",
          "Please enter a valid email.",
          "Please choose a subject.",
          "Please write a bit more.",
        ]),
      );
    }

    const tooLong = schema.safeParse({
      ...valid,
      name: "a".repeat(CONTACT_LIMITS.name.max + 1),
    });
    expect(tooLong.success).toBe(false);
    if (!tooLong.success) {
      expect(tooLong.error.issues.map((issue) => issue.message)).toContain(
        "That is too long.",
      );
    }
  });

  it("sem tooLong injetado, mantém a mensagem padrão de texto longo", () => {
    const schema = createContactSchema({
      name: "Name?",
      email: "Email?",
      type: "Type?",
      message: "Message?",
    });

    const result = schema.safeParse({
      ...valid,
      message: "a".repeat(CONTACT_LIMITS.message.max + 1),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.message)).toContain(
        "Texto longo demais. Encurte um pouco e tente de novo.",
      );
    }
  });
});

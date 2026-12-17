import { NextResponse } from "next/server";

import { contactSchema, type ContactType } from "@/lib/contact-schema";

/**
 * Endpoint próprio do formulário de contato.
 *
 * O envio sai do servidor (EmailJS REST) para as chaves não irem
 * no bundle do browser. Envs necessárias na Vercel (server-only,
 * sem prefixo NEXT_PUBLIC_):
 *   EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY
 *   EMAILJS_PRIVATE_KEY (opcional; vira o accessToken do EmailJS)
 * Sem elas, responde 503 — nunca finge que enviou.
 *
 * No painel do EmailJS (Account → Security), o acesso de API
 * precisa estar em Hybrid ou Server-side: o padrão Client-side
 * rejeita chamadas vindas do servidor com 403. No modo
 * Server-side, a chave privada passa a ser obrigatória.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Rótulo em português no e-mail que chega para o Yuri, independente
// do idioma em que a pessoa preencheu o formulário.
const TYPE_LABELS: Record<ContactType, string> = {
  job: "vaga",
  project: "projeto",
  other: "outro",
};

const MAX_BODY_BYTES = 16_384;

// Rate limit simples em memória, por IP. É por instância (em
// serverless cada instância tem o seu mapa), então funciona como
// freio contra abuso óbvio, não como garantia rígida.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const attemptsByIp = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (attemptsByIp.get(ip) ?? []).filter(
    (at) => now - at < RATE_LIMIT_WINDOW_MS,
  );
  recent.push(now);
  attemptsByIp.set(ip, recent);

  // Limpeza ocasional para o mapa não crescer sem fim.
  if (attemptsByIp.size > 1000) {
    for (const [key, times] of attemptsByIp) {
      if (times.every((at) => now - at >= RATE_LIMIT_WINDOW_MS)) {
        attemptsByIp.delete(key);
      }
    }
  }

  return recent.length > RATE_LIMIT_MAX;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request), Date.now())) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "payload_too_large" },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "payload_too_large" },
        { status: 413 },
      );
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation",
        fields: [
          ...new Set(
            parsed.error.issues.map((issue) => String(issue.path[0] ?? "")),
          ),
        ],
      },
      { status: 400 },
    );
  }

  const values = parsed.data;

  // Honeypot preenchido: sucesso falso, nada é enviado.
  if (values._hp) {
    return NextResponse.json({ ok: true });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.error(
      "[contato] EMAILJS_SERVICE_ID/TEMPLATE_ID/PUBLIC_KEY ausentes no servidor",
    );
    return NextResponse.json(
      { ok: false, error: "email_not_configured" },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          ...(privateKey ? { accessToken: privateKey } : {}),
          template_params: {
            from_name: values.name,
            from_email: values.email,
            reply_to: values.email,
            contact_type: TYPE_LABELS[values.type],
            subject: `Contato pelo site — ${TYPE_LABELS[values.type]}`,
            // O tipo também vai no corpo: se o template do EmailJS
            // ainda não usar {{contact_type}}/{{subject}}, nada se perde.
            message: `[Assunto: ${TYPE_LABELS[values.type]}]\n\n${values.message}`,
          },
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok) {
      // O corpo da resposta traz o motivo (ex.: acesso de API em
      // modo Client-side, chave inválida). Sem ele, o log só
      // mostra o status e não dá para saber o que corrigir.
      const detail = await response.text().catch(() => "");
      console.error(
        `[contato] EmailJS respondeu ${response.status}: ${detail.slice(0, 300)}`,
      );
      return NextResponse.json(
        { ok: false, error: "email_send_failed" },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[contato] falha ao chamar o EmailJS", error);
    return NextResponse.json(
      { ok: false, error: "email_send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

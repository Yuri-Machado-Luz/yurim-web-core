import "@/styles/global.css";

import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { PageShell } from "@/components/composed";
import { Toaster } from "@/components/ui";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { personJsonLd, rootMetadata, SITE } from "@/meta";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
// Mono só aparece em código de post: sem preload, o browser só baixa
// a fonte nas páginas que realmente a usam (blog), não em todas.
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const fontVariables = [
  fontSans.variable,
  fontDisplay.variable,
  fontMono.variable,
].join(" ");

const jsonLd = personJsonLd();

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return rootMetadata(locale);
}

/**
 * Root layout dentro de [locale]: é o que permite `<html lang>` correto
 * por idioma (com o root acima do segmento, /en herdava lang="pt-BR").
 */
export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const clientMessages = { shared: messages.shared };

  return (
    <html
      lang={locale}
      className={cn("dark h-full antialiased", fontVariables, "font-sans")}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="text-foreground flex min-h-full flex-col">
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <PageShell>{children}</PageShell>
          <Toaster theme="dark" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

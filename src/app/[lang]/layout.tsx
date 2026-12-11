import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AuthProvider } from "@/components/auth-provider";
import { Shell } from "@/components/shell";
import { I18nProvider } from "@/lib/i18n/client";
import { hasLocale, locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import "../globals.css";

// latin-ext covers Welsh letters such as ŵ and ŷ.
const body = Atkinson_Hyperlegible_Next({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const heading = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-heading" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: { default: "TUTOR", template: "%s · TUTOR" },
    description: getMessages(lang).meta.description,
    alternates: { languages: { en: "/en", cy: "/cy" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${body.variable} ${heading.variable} antialiased`}>
      <body>
        <I18nProvider locale={lang} messages={getMessages(lang)}>
          <AuthProvider>
            {/* The shell reads the URL; on routes with runtime params that value streams in. */}
            <Suspense>
              <Shell>{children}</Shell>
            </Suspense>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}

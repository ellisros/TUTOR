import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import { getMessages, type Messages } from "./messages";

/** Read and validate the [lang] segment in a page or layout. */
export async function localeFrom(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}

export async function pageTitle(params: Promise<{ lang: string }>, pick: (t: Messages) => string): Promise<Metadata> {
  return { title: pick(getMessages(await localeFrom(params))) };
}

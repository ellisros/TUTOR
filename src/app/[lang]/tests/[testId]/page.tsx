import { notFound } from "next/navigation";
import { TestRunner } from "@/components/views/test-runner";
import { assessmentById, assessments } from "@/lib/content";
import { locales } from "@/lib/i18n/config";
import { localeFrom } from "@/lib/i18n/server";

export function generateStaticParams() {
  return locales.flatMap((lang) => assessments.map((a) => ({ lang, testId: a.id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tests/[testId]">) {
  const locale = await localeFrom(params);
  const a = assessmentById.get((await params).testId);
  return a ? { title: a.title[locale] } : {};
}

export default async function TestPage({ params }: PageProps<"/[lang]/tests/[testId]">) {
  await localeFrom(params);
  const { testId } = await params;
  if (!assessmentById.has(testId)) notFound();
  return <TestRunner testId={testId} />;
}

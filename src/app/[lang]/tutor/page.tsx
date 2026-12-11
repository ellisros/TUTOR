import { TutorView } from "@/components/views/tutor";
import { lessonById, lessons, questionById } from "@/lib/content";
import { fmt } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { localeFrom, pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/tutor">) => pageTitle(params, (t) => t.tutor.title);

export default async function TutorPage({ params, searchParams }: PageProps<"/[lang]/tutor">) {
  const locale = await localeFrom(params);
  const sp = await searchParams;
  const question = typeof sp.question === "string" ? questionById.get(sp.question) : undefined;
  // A question from a test opens the tutor on the lesson that quizzes it, if there is one.
  const lessonId =
    (typeof sp.lesson === "string" && lessonById.has(sp.lesson) ? sp.lesson : undefined) ??
    (question && lessons.find((l) => l.quiz.includes(question.id))?.id);
  const draft = question ? fmt(getMessages(locale).tutor.explainQuestion, { prompt: question.prompt[locale] }) : "";
  return <TutorView key={`${lessonId}-${question?.id}`} initialLesson={lessonId ?? ""} initialDraft={draft} />;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CardsIcon, SparkIcon } from "@/components/icons";
import { LessonReader } from "@/components/lesson-reader";
import { LessonActions } from "@/components/lesson-actions";
import { lessonById, lessons, topicById } from "@/lib/content";
import { boardById, qualificationById, subjectById } from "@/lib/content/catalogue";
import { fmt, locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { localeFrom } from "@/lib/i18n/server";

export function generateStaticParams() {
  return locales.flatMap((lang) => lessons.map((l) => ({ lang, lessonId: l.id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/learn/[lessonId]">) {
  const locale = await localeFrom(params);
  const lesson = lessonById.get((await params).lessonId);
  return lesson ? { title: lesson.title[locale], description: lesson.summary[locale] } : {};
}

export default async function LessonPage({ params }: PageProps<"/[lang]/learn/[lessonId]">) {
  const locale = await localeFrom(params);
  const lesson = lessonById.get((await params).lessonId);
  if (!lesson) notFound();
  const t = getMessages(locale);
  const topic = topicById.get(lesson.topicId)!;
  const order = topic.lessons;
  const prev = lessonById.get(order[order.indexOf(lesson.id) - 1]);
  const next = lessonById.get(order[order.indexOf(lesson.id) + 1]);
  const base = `/${locale}`;

  return (
    <article className="mx-auto max-w-[44rem]">
      <nav className="mb-6 text-sm text-ink-soft">
        <Link href={`${base}/learn`} className="hover:text-ink hover:underline">
          {subjectById.get(lesson.subjectId)!.name[locale]}
        </Link>
        <span aria-hidden> / </span>
        <span>{topic.title[locale]}</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-4xl font-extrabold sm:text-5xl">{lesson.title[locale]}</h1>
        <p className="mt-4 text-xl leading-relaxed text-ink-soft">{lesson.summary[locale]}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="chip bg-surface text-ink-soft ring-1 ring-line">{fmt(t.learn.readTime, { n: lesson.minutes })}</span>
          {lesson.specRefs.map((r) => {
            const q = qualificationById.get(r.qualificationId)!;
            return (
              <span key={r.qualificationId} className="chip bg-brand-soft text-brand-strong">
                {fmt(t.learn.specRef, { board: boardById.get(q.boardId)!.name[locale], ref: r.ref })}
              </span>
            );
          })}
        </div>
        {locale === "cy" && lesson.cyStatus === "draft" && (
          <p className="mt-5 rounded-2xl border border-sun bg-sun-soft px-4 py-3 text-sm">{t.common.welshDraft}</p>
        )}
      </header>

      <LessonReader standard={lesson.body[locale]} simple={lesson.simple?.[locale]} t={t} />

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link href={`${base}/flashcards/lesson-${lesson.id}`} className="card flex items-center gap-3 p-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lift">
          <span className="flex size-10 items-center justify-center rounded-xl bg-sun-soft">
            <CardsIcon />
          </span>
          {t.learn.studyTerms}
        </Link>
        <Link href={`${base}/tutor?lesson=${lesson.id}`} className="card flex items-center gap-3 p-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lift">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
            <SparkIcon />
          </span>
          {t.learn.askTutor}
        </Link>
      </div>

      <LessonActions lessonId={lesson.id} quiz={lesson.quiz} />

      <nav className="mt-10 flex justify-between gap-4 border-t border-line pt-6">
        {prev ? (
          <Link href={`${base}/learn/${prev.id}`} className="group flex max-w-[48%] items-center gap-2 text-left">
            <ArrowLeft className="size-5 shrink-0" />
            <span>
              <span className="block text-sm text-ink-soft">{t.learn.previous}</span>
              <span className="font-semibold group-hover:underline">{prev.title[locale]}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`${base}/learn/${next.id}`} className="group flex max-w-[48%] items-center gap-2 text-right">
            <span>
              <span className="block text-sm text-ink-soft">{t.learn.following}</span>
              <span className="font-semibold group-hover:underline">{next.title[locale]}</span>
            </span>
            <ArrowRight className="size-5 shrink-0" />
          </Link>
        )}
      </nav>
    </article>
  );
}

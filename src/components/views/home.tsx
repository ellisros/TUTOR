"use client";

import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { assessmentById, lessonById, topics } from "@/lib/content";
import { qualificationById, subjectById } from "@/lib/content/catalogue";
import { boardName, qualificationTitle } from "@/lib/content/labels";
import { allDueDeck } from "@/lib/decks";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useProgress } from "@/lib/progress/store";

export function HomeView() {
  const { locale, t } = useI18n();
  const p = useProgress();
  const base = `/${locale}`;

  const chosen = p.qualifications.map((id) => qualificationById.get(id)).filter((q) => !!q);
  const subjectIds = new Set(chosen.map((q) => q.subjectId));
  const relevantTopics = topics.filter((tp) => !subjectIds.size || subjectIds.has(tp.subjectId));
  const lessonIds = relevantTopics.flatMap((tp) => tp.lessons);
  const done = lessonIds.filter((id) => p.lessons[id]?.completedAt).length;
  const next = lessonIds.map((id) => lessonById.get(id)!).find((l) => !p.lessons[l.id]?.completedAt);
  const due = allDueDeck(p, locale, t.flashcards.reviewDue).cards.length;

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl sm:text-6xl">{t.home.title}</h1>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">{chosen.length ? t.home.subtitle : t.home.subtitleNoSubjects}</p>
        {!chosen.length && (
          <Link href={`${base}/subjects`} className="btn btn-primary mt-5">
            {t.home.chooseSubjects} <ArrowRight />
          </Link>
        )}
      </header>

      {/* The next lesson is set out like the head of an exam paper. */}
      <section className="overflow-hidden rounded-[0.625rem] border-2 border-ink bg-surface">
        <p className="border-b-2 border-ink bg-sun px-5 py-2 text-sm font-bold sm:px-7">{t.home.continueTitle}</p>
        {next ? (
          <>
            <div className="px-5 pb-5 pt-6 sm:px-7">
              <h2 className="text-3xl sm:text-4xl">{next.title[locale]}</h2>
              <p className="mt-3 max-w-prose text-ink-soft">{next.summary[locale]}</p>
            </div>
            <dl className="grid grid-cols-2 border-y-2 border-ink text-sm sm:grid-cols-[1.4fr_1fr_1.4fr]">
              <div className="border-r-2 border-ink px-5 py-3 sm:px-7">
                <dt className="text-ink-soft">{t.home.fieldSubject}</dt>
                <dd className="font-bold">{subjectById.get(next.subjectId)!.name[locale]}</dd>
              </div>
              <div className="px-5 py-3 sm:border-r-2 sm:border-ink">
                <dt className="text-ink-soft">{t.home.fieldTime}</dt>
                <dd className="font-bold">{fmt(t.learn.readTime, { n: next.minutes })}</dd>
              </div>
              <div className="col-span-2 border-t-2 border-ink px-5 py-3 sm:col-span-1 sm:border-t-0 sm:px-7">
                <dt className="text-ink-soft">{t.home.fieldTopic}</dt>
                <dd className="font-bold">{topics.find((tp) => tp.lessons.includes(next.id))?.title[locale]}</dd>
              </div>
            </dl>
            <div className="px-5 py-5 sm:px-7">
              <Link href={`${base}/learn/${next.id}`} className="btn btn-primary">
                {t.common.start} <ArrowRight />
              </Link>
            </div>
          </>
        ) : (
          <p className="px-5 py-6 text-ink-soft sm:px-7">{t.home.continueNone}</p>
        )}
      </section>

      {/* One ruled strip instead of three separate cards. */}
      <section aria-label={t.nav.progress} className="grid grid-cols-3 overflow-hidden rounded-[0.625rem] border-[1.5px] border-ink bg-surface">
        <div className="p-4 sm:p-5">
          <p className="font-sans text-4xl font-bold sm:text-5xl">
            {done}
            <span className="text-2xl text-ink-soft">/{lessonIds.length}</span>
          </p>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{t.home.lessonsDone}</p>
        </div>
        <div className="border-x-[1.5px] border-ink p-4 sm:p-5">
          <p className={`font-sans text-4xl font-bold sm:text-5xl ${due ? "text-accent" : ""}`}>{due}</p>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{t.home.cardsDue}</p>
          <Link href={`${base}/flashcards/${due ? "due" : ""}`} className="mt-2 inline-block text-sm font-bold text-brand underline underline-offset-4">
            {due ? t.home.studyDue : t.nav.flashcards}
          </Link>
        </div>
        <div className="p-4 sm:p-5">
          <p className="font-sans text-4xl font-bold sm:text-5xl">{p.attempts.length}</p>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{t.home.testsTaken}</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold">{t.home.yourSubjects}</h2>
          {chosen.length ? (
            <ul className="mt-4 space-y-2">
              {chosen.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-3 rounded-lg bg-paper px-4 py-3">
                  <span className="font-semibold">{qualificationTitle(q, locale, t)}</span>
                  <span className="chip bg-surface text-ink-soft">{boardName(q, locale)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-ink-soft">{t.home.subtitleNoSubjects}</p>
          )}
          <Link href={`${base}/learn`} className="mt-4 inline-flex items-center gap-1 font-semibold text-brand hover:underline">
            {t.home.browseLessons} <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">{t.home.recentTests}</h2>
          {p.attempts.length ? (
            <ul className="mt-4 space-y-2">
              {p.attempts.slice(0, 4).map((a) => {
                const pct = Math.round((a.score / a.max) * 100);
                return (
                  <li key={a.id} className="flex items-center justify-between gap-3 rounded-lg bg-paper px-4 py-3">
                    <span className="font-semibold">{assessmentById.get(a.assessmentId)?.title[locale] ?? a.assessmentId}</span>
                    <span className={`chip ${pct >= 70 ? "bg-good-soft text-good" : pct >= 40 ? "bg-sun-soft text-ink" : "bg-bad-soft text-bad"}`}>
                      {pct}%
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-3 text-ink-soft">{t.home.noTests}</p>
          )}
        </div>
      </section>
    </div>
  );
}

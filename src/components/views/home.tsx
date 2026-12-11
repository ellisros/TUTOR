"use client";

import Link from "next/link";
import { ArrowRight, BookIcon, CardsIcon, TestIcon } from "@/components/icons";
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

  const stats = [
    { label: t.home.lessonsDone, value: `${done}/${lessonIds.length}`, Icon: BookIcon, tone: "bg-brand-soft text-brand-strong" },
    { label: t.home.cardsDue, value: due, Icon: CardsIcon, tone: "bg-sun-soft text-ink" },
    { label: t.home.testsTaken, value: p.attempts.length, Icon: TestIcon, tone: "bg-accent-soft text-accent" },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold sm:text-5xl">{t.home.title}</h1>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">{chosen.length ? t.home.subtitle : t.home.subtitleNoSubjects}</p>
        {!chosen.length && (
          <Link href={`${base}/subjects`} className="btn btn-primary mt-5">
            {t.home.chooseSubjects} <ArrowRight />
          </Link>
        )}
      </header>

      <section className="grid grid-cols-3 gap-3 sm:gap-4">
        {stats.map(({ label, value, Icon, tone }) => (
          <div key={label} className="card p-4 sm:p-5">
            <span className={`inline-flex size-9 items-center justify-center rounded-xl ${tone}`}>
              <Icon />
            </span>
            <p className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">{value}</p>
            <p className="text-sm leading-snug text-ink-soft">{label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="card relative overflow-hidden p-6 sm:p-7">
          <p className="eyebrow">{t.home.continueTitle}</p>
          {next ? (
            <>
              <h2 className="mt-2 text-2xl font-bold">{next.title[locale]}</h2>
              <p className="mt-2 text-ink-soft">{next.summary[locale]}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href={`${base}/learn/${next.id}`} className="btn btn-primary">
                  {t.common.start} <ArrowRight />
                </Link>
                <span className="text-sm text-ink-soft">
                  {subjectById.get(next.subjectId)!.name[locale]} · {fmt(t.learn.readTime, { n: next.minutes })}
                </span>
              </div>
            </>
          ) : (
            <p className="mt-2 text-ink-soft">{t.home.continueNone}</p>
          )}
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand-soft/70" />
        </div>

        <div className="card flex flex-col p-6 sm:p-7">
          <p className="eyebrow">{t.home.cardsDue}</p>
          <p className="mt-2 font-display text-5xl font-extrabold">{due}</p>
          <p className="mt-1 text-ink-soft">{due ? fmt(t.flashcards.due, { n: due }) : t.home.nothingDue}</p>
          <Link href={`${base}/flashcards/${due ? "due" : ""}`} className={`btn mt-auto self-start ${due ? "btn-primary" : "btn-ghost"} mt-5`}>
            {due ? t.home.studyDue : t.nav.flashcards}
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold">{t.home.yourSubjects}</h2>
          {chosen.length ? (
            <ul className="mt-4 space-y-2">
              {chosen.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3">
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
                  <li key={a.id} className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3">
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

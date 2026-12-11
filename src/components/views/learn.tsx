"use client";

import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { lessonById, topics } from "@/lib/content";
import { qualificationById, subjectById } from "@/lib/content/catalogue";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useProgress } from "@/lib/progress/store";

export function LearnView() {
  const { locale, t } = useI18n();
  const p = useProgress();
  const mine = new Set(p.qualifications.map((id) => qualificationById.get(id)?.subjectId));
  // Subjects with written content, the student's own subjects first.
  const subjectIds = [...new Set(topics.map((tp) => tp.subjectId))].sort((a, b) => Number(mine.has(b)) - Number(mine.has(a)));

  return (
    <div>
      <PageHeader title={t.learn.title} intro={t.learn.intro} />
      <div className="space-y-12">
        {subjectIds.map((sid) => (
          <section key={sid}>
            <h2 className="mb-5 text-2xl font-extrabold">{subjectById.get(sid)!.name[locale]}</h2>
            <div className="space-y-5">
              {topics
                .filter((tp) => tp.subjectId === sid)
                .map((tp) => {
                  const done = tp.lessons.filter((id) => p.lessons[id]?.completedAt).length;
                  const pct = tp.lessons.length ? (done / tp.lessons.length) * 100 : 0;
                  return (
                    <article key={tp.id} className="card p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-xl font-bold">{tp.title[locale]}</h3>
                        {tp.specNote && <span className="chip bg-paper text-ink-soft">{tp.specNote}</span>}
                      </div>
                      {tp.lessons.length > 0 && (
                        <div className="mt-3 flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper" aria-hidden>
                            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-sm text-ink-soft">{fmt(t.learn.lessonsInTopic, { done, total: tp.lessons.length })}</span>
                        </div>
                      )}
                      <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                        {tp.lessons.map((id) => {
                          const lesson = lessonById.get(id)!;
                          const complete = !!p.lessons[id]?.completedAt;
                          return (
                            <li key={id}>
                              <Link
                                href={`/${locale}/learn/${id}`}
                                className="group flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 transition hover:-translate-y-0.5 hover:border-brand hover:bg-surface"
                              >
                                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${complete ? "bg-good text-white" : "border-2 border-line bg-surface"}`}>
                                  {complete && <CheckIcon className="size-4" />}
                                  {complete && <span className="sr-only">{t.learn.completed}</span>}
                                </span>
                                <span className="flex-1 font-semibold group-hover:text-brand-strong">{lesson.title[locale]}</span>
                                <span className="text-sm text-ink-soft">{fmt(t.learn.readTime, { n: lesson.minutes })}</span>
                              </Link>
                            </li>
                          );
                        })}
                        {tp.planned.map((title) => (
                          <li key={title.en} className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-4 py-3 text-ink-soft">
                            <span className="size-7 shrink-0 rounded-full border-2 border-dashed border-line" />
                            <span className="flex-1">{title[locale]}</span>
                            <span className="text-sm">{t.learn.planned}</span>
                          </li>
                        ))}
                      </ol>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

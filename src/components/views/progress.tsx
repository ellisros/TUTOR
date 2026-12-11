"use client";

import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { assessmentById, lessonById, topicById, topics } from "@/lib/content";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useProgress } from "@/lib/progress/store";
import { MAX_LEVEL } from "@/lib/srs";

const LEVEL_COLOURS = ["#e4ded3", "#f9e0dd", "#fce7da", "#fdf3d6", "#dcefe8", "#0f5c4d"];

export function ProgressView() {
  const { locale, t } = useI18n();
  const p = useProgress();

  const levels = Array.from({ length: MAX_LEVEL + 1 }, (_, lvl) => Object.values(p.cards).filter((c) => c.level === lvl).length);
  const tallest = Math.max(1, ...levels);
  const reviews = Object.values(p.cards).reduce((s, c) => s + c.reviews, 0);

  const byTopic: Record<string, { score: number; max: number }> = {};
  for (const a of p.attempts)
    for (const [topic, r] of Object.entries(a.byTopic)) {
      const e = (byTopic[topic] ??= { score: 0, max: 0 });
      e.score += r.score;
      e.max += r.max;
    }

  return (
    <div className="space-y-8">
      <PageHeader title={t.progress.title} intro={t.progress.intro} />

      <section className="card p-6">
        <h2 className="text-xl font-bold">{t.progress.lessons}</h2>
        <div className="mt-4 space-y-6">
          {topics
            .filter((tp) => tp.lessons.length)
            .map((tp) => {
              const done = tp.lessons.filter((id) => p.lessons[id]?.completedAt).length;
              return (
                <div key={tp.id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">{tp.title[locale]}</span>
                    <span className="text-ink-soft">{fmt(t.progress.lessonsOf, { done, total: tp.lessons.length })}</span>
                  </div>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {tp.lessons.map((id) => {
                      const lp = p.lessons[id];
                      return (
                        <li key={id}>
                          <Link href={`/${locale}/learn/${id}`} className="flex items-center gap-2 rounded-lg bg-paper px-3 py-2 text-sm hover:bg-brand-soft">
                            <span className={`flex size-5 items-center justify-center rounded-full ${lp?.completedAt ? "bg-good text-white" : "border-2 border-line"}`}>
                              {lp?.completedAt && <CheckIcon className="size-3" />}
                            </span>
                            <span className="flex-1">{lessonById.get(id)!.title[locale]}</span>
                            {lp?.quizMax !== undefined && <span className="text-ink-soft">{fmt(t.progress.quizBest, { score: lp.quizScore ?? 0, max: lp.quizMax })}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold">{t.progress.cardsByLevel}</h2>
            <span className="text-sm text-ink-soft">{fmt(t.progress.reviewed, { n: reviews })}</span>
          </div>
          <div className="mt-6 flex h-40 items-end gap-3" role="img" aria-label={levels.map((n, i) => `${fmt(t.flashcards.box, { n: i })}: ${n}`).join(", ")}>
            {levels.map((n, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-sm font-bold">{n}</span>
                <div className="w-full rounded-t-lg transition-all" style={{ height: `${(n / tallest) * 100}%`, minHeight: 4, background: LEVEL_COLOURS[i] }} />
                <span className="text-xs text-ink-soft">{i}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">{t.progress.levelHelp}</p>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold">{t.progress.topicPerformance}</h2>
          {Object.keys(byTopic).length ? (
            <div className="mt-4 space-y-3">
              {Object.entries(byTopic).map(([topic, r]) => {
                const pct = Math.round((r.score / r.max) * 100);
                return (
                  <div key={topic}>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{topicById.get(topic)?.title[locale] ?? topic}</span>
                      <span className="tabular-nums text-ink-soft">{pct}%</span>
                    </div>
                    <div className="mt-1 h-3 overflow-hidden rounded-full bg-paper">
                      <div className={`h-full rounded-full ${pct >= 70 ? "bg-good" : pct >= 40 ? "bg-sun" : "bg-bad"}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
              <ul className="mt-5 space-y-1 border-t border-line pt-4 text-sm">
                {p.attempts.slice(0, 8).map((a) => (
                  <li key={a.id} className="flex justify-between gap-3">
                    <span>{assessmentById.get(a.assessmentId)?.title[locale] ?? a.assessmentId}</span>
                    <span className="tabular-nums text-ink-soft">
                      {a.score}/{a.max} · {new Date(a.finishedAt).toLocaleDateString(locale === "cy" ? "cy-GB" : "en-GB")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-3 text-ink-soft">{t.progress.noAttempts}</p>
          )}
        </section>
      </div>
    </div>
  );
}

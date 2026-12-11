"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ClockIcon, SparkIcon } from "@/components/icons";
import { initialAnswer, QuestionView } from "@/components/question-view";
import { isAnswered, mark } from "@/lib/assess/mark";
import { assessmentById, questionById, topicById } from "@/lib/content";
import type { Answer } from "@/lib/content/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { addAttempt } from "@/lib/progress/store";

type Phase = "setup" | "running" | "marking" | "done";

export function TestRunner({ testId }: { testId: string }) {
  const { locale, t } = useI18n();
  const test = assessmentById.get(testId)!;
  const qs = test.questionIds.map((id) => questionById.get(id)!);
  const fresh = () => Object.fromEntries(qs.map((q) => [q.id, initialAnswer(q)]));

  const [phase, setPhase] = useState<Phase>("setup");
  const [timed, setTimed] = useState(true);
  const [answers, setAnswers] = useState<Record<string, Answer | undefined>>(fresh);
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(test.minutes * 60);
  const [timeUp, setTimeUp] = useState(false);
  const startedAt = useRef("");

  const max = qs.reduce((s, q) => s + q.marks, 0);
  const score = qs.reduce((s, q) => s + mark(q, answers[q.id]), 0);
  const hasWritten = qs.some((q) => q.kind === "written");

  function finish() {
    const byTopic: Record<string, { score: number; max: number }> = {};
    for (const q of qs) {
      const entry = (byTopic[q.topicId] ??= { score: 0, max: 0 });
      entry.score += mark(q, answers[q.id]);
      entry.max += q.marks;
    }
    addAttempt({
      id: crypto.randomUUID(),
      assessmentId: test.id,
      timed,
      startedAt: startedAt.current,
      finishedAt: new Date().toISOString(),
      score,
      max,
      byTopic,
      answers,
    });
    setPhase("done");
    window.scrollTo({ top: 0 });
  }

  function submit(force = false) {
    if (!force && qs.some((q) => !isAnswered(q, answers[q.id])) && !confirm(t.tests.confirmSubmit)) return;
    if (hasWritten) {
      setPhase("marking");
      window.scrollTo({ top: 0 });
    } else finish();
  }

  // Countdown. When it reaches zero the test is submitted as it stands.
  const latestSubmit = useRef(submit);
  useEffect(() => {
    latestSubmit.current = submit;
  });
  useEffect(() => {
    if (phase !== "running" || !timed) return;
    const id = setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setTimeUp(true);
        latestSubmit.current(true);
      } else setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [phase, timed, secondsLeft]);

  const back = (
    <Link href={`/${locale}/tests`} className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
      <ArrowLeft className="size-4" /> {t.tests.allTests}
    </Link>
  );

  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-2xl">
        {back}
        <div className="card mt-4 p-6 sm:p-8">
          <p className="eyebrow">{t.tests.kind[test.kind]}</p>
          <h1 className="mt-1 text-3xl font-extrabold">{test.title[locale]}</h1>
          <p className="mt-2 text-ink-soft">{test.description[locale]}</p>
          <p className="mt-4 text-sm font-semibold text-ink-soft">
            {fmt(t.tests.questions, { n: qs.length })} · {fmt(t.tests.totalMarks, { n: max })}
          </p>
          <div role="radiogroup" className="mt-6 grid gap-3 sm:grid-cols-2">
            {[true, false].map((value) => (
              <label key={String(value)} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${timed === value ? "border-brand bg-brand-soft" : "border-line"}`}>
                <input type="radio" name="mode" checked={timed === value} onChange={() => setTimed(value)} className="size-5 accent-[var(--color-brand)]" />
                <span>
                  <span className="block font-bold">{value ? t.tests.timed : t.tests.untimed}</span>
                  {value && <span className="text-sm text-ink-soft">{fmt(t.tests.timeLimit, { n: test.minutes })}</span>}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-soft">{t.tests.practiceNotice}</p>
          <button
            type="button"
            className="btn btn-primary mt-6 px-6 py-3 text-lg"
            onClick={() => {
              startedAt.current = new Date().toISOString();
              setPhase("running");
            }}
          >
            {t.tests.begin}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "running") {
    const q = qs[current];
    const mins = Math.floor(secondsLeft / 60);
    const secs = String(secondsLeft % 60).padStart(2, "0");
    return (
      <div className="mx-auto max-w-3xl">
        <div className="sticky top-[3.6rem] z-20 -mx-4 mb-6 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0">
          <span className="font-semibold">{fmt(t.tests.questionOf, { n: current + 1, total: qs.length })}</span>
          {timed && (
            <span className={`chip px-3 py-1.5 text-base tabular-nums ${secondsLeft < 60 ? "bg-bad-soft text-bad" : "bg-surface ring-1 ring-line"}`} role="timer" aria-label={t.tests.timeLeft}>
              <ClockIcon className="size-4" /> {mins}:{secs}
            </span>
          )}
        </div>

        <nav aria-label={t.tests.title} className="mb-6 flex flex-wrap gap-1.5">
          {qs.map((x, i) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setCurrent(i)}
              aria-current={i === current ? "step" : undefined}
              aria-label={fmt(t.tests.questionOf, { n: i + 1, total: qs.length })}
              className={`size-9 rounded-xl text-sm font-bold transition ${
                i === current ? "bg-ink text-white" : isAnswered(x, answers[x.id]) && x.kind !== "order" ? "bg-brand-soft text-brand-strong" : "bg-surface ring-1 ring-line"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </nav>

        <div key={q.id} className="card pop-in p-5 sm:p-7">
          <QuestionView q={q} answer={answers[q.id]} onChange={(a) => setAnswers({ ...answers, [q.id]: a })} />
        </div>

        <div className="mt-6 flex justify-between gap-3">
          <button type="button" className="btn btn-ghost" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
            <ArrowLeft className="size-4" /> {t.tests.previous}
          </button>
          {current < qs.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={() => setCurrent((c) => c + 1)}>
              {t.common.next} <ArrowRight className="size-4" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => submit()}>
              {t.tests.submit}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (phase === "marking") {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {timeUp && <p className="rounded-2xl bg-sun-soft px-4 py-3 font-semibold">{t.tests.timeUp}</p>}
        <h1 className="text-3xl font-extrabold">{t.tests.selfMarked}</h1>
        <p className="text-ink-soft">{t.tests.selfMark}</p>
        {qs.map((q, i) =>
          q.kind === "written" ? (
            <div key={q.id} className="card p-5 sm:p-7">
              <QuestionView q={q} number={i + 1} reveal answer={answers[q.id] ?? { text: "", ticked: [] }} onChange={(a) => setAnswers({ ...answers, [q.id]: a })} />
            </div>
          ) : null,
        )}
        <button type="button" className="btn btn-primary px-6 py-3 text-lg" onClick={finish}>
          {t.tests.results}
        </button>
      </div>
    );
  }

  const topicRows = Object.entries(
    qs.reduce<Record<string, { score: number; max: number }>>((acc, q) => {
      const e = (acc[q.topicId] ??= { score: 0, max: 0 });
      e.score += mark(q, answers[q.id]);
      e.max += q.marks;
      return acc;
    }, {}),
  );
  const pct = Math.round((score / max) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {back}
      {timeUp && !hasWritten && <p className="rounded-2xl bg-sun-soft px-4 py-3 font-semibold">{t.tests.timeUp}</p>}
      <section className="card pop-in overflow-hidden">
        <div className="flex flex-wrap items-center gap-6 p-6 sm:p-8">
          <div
            className="flex size-28 shrink-0 items-center justify-center rounded-full"
            style={{ background: `conic-gradient(var(--color-brand) ${pct * 3.6}deg, var(--color-paper) 0)` }}
            aria-hidden
          >
            <span className="flex size-22 items-center justify-center rounded-full bg-surface font-display text-3xl font-extrabold">{pct}%</span>
          </div>
          <div>
            <p className="eyebrow">{t.tests.results}</p>
            <h1 className="text-3xl font-extrabold">{test.title[locale]}</h1>
            <p className="mt-1 text-lg text-ink-soft">{fmt(t.tests.scoreLine, { score, max })}</p>
          </div>
        </div>
        <div className="border-t border-line px-6 py-4 sm:px-8">
          <p className="mb-2 font-bold">{t.tests.byTopic}</p>
          {topicRows.map(([topic, r]) => (
            <div key={topic} className="flex items-center gap-3 py-1">
              <span className="w-40 shrink-0 text-sm">{topicById.get(topic)?.title[locale] ?? topic}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper">
                <div className="h-full rounded-full bg-brand" style={{ width: `${(r.score / r.max) * 100}%` }} />
              </div>
              <span className="text-sm tabular-nums text-ink-soft">
                {r.score}/{r.max}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 border-t border-line px-6 py-4 sm:px-8">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setAnswers(fresh());
              setCurrent(0);
              setSecondsLeft(test.minutes * 60);
              setTimeUp(false);
              setPhase("setup");
            }}
          >
            {t.tests.retake}
          </button>
        </div>
      </section>

      {qs.map((q, i) => (
        <div key={q.id} className="card p-5 sm:p-7">
          <QuestionView q={q} number={i + 1} reveal answer={answers[q.id]} onChange={() => {}} />
          {mark(q, answers[q.id]) < q.marks && (
            <Link href={`/${locale}/tutor?question=${q.id}`} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
              <SparkIcon className="size-4" /> {t.tests.explainWithTutor}
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

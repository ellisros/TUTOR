"use client";

import { useState } from "react";
import { CheckIcon } from "./icons";
import { initialAnswer, QuestionView } from "./question-view";
import { mark } from "@/lib/assess/mark";
import { questionById } from "@/lib/content";
import type { Answer } from "@/lib/content/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { completeLesson, saveQuizScore, useProgress } from "@/lib/progress/store";

/** End-of-lesson mini quiz and the "mark as complete" control. */
export function LessonActions({ lessonId, quiz }: { lessonId: string; quiz: string[] }) {
  const { t } = useI18n();
  const p = useProgress();
  const qs = quiz.map((id) => questionById.get(id)!);
  const [answers, setAnswers] = useState<Record<string, Answer | undefined>>(() =>
    Object.fromEntries(qs.map((q) => [q.id, initialAnswer(q)])),
  );
  const [checked, setChecked] = useState(false);
  const done = !!p.lessons[lessonId]?.completedAt;
  const score = qs.reduce((s, q) => s + mark(q, answers[q.id]), 0);
  const max = qs.reduce((s, q) => s + q.marks, 0);

  return (
    <>
      <section className="card mt-10 p-5 sm:p-7" aria-labelledby="quiz-title">
        <h2 id="quiz-title" className="text-2xl font-bold">
          {t.learn.quizTitle}
        </h2>
        <p className="mt-1 text-ink-soft">{t.learn.quizIntro}</p>
        <div className="mt-6 space-y-8">
          {qs.map((q, i) => (
            <QuestionView
              key={q.id}
              q={q}
              number={i + 1}
              answer={answers[q.id]}
              reveal={checked}
              onChange={(a) => {
                const next = { ...answers, [q.id]: a };
                setAnswers(next);
                // Self-marked written answers can change the score after checking.
                if (checked) saveQuizScore(lessonId, qs.reduce((s, x) => s + mark(x, next[x.id]), 0), max);
              }}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4" aria-live="polite">
          {checked ? (
            <>
              <p className="font-display text-xl font-bold">{fmt(t.learn.quizScore, { score, max })}</p>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setAnswers(Object.fromEntries(qs.map((q) => [q.id, initialAnswer(q)])));
                  setChecked(false);
                }}
              >
                {t.common.retry}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setChecked(true);
                saveQuizScore(lessonId, score, max);
              }}
            >
              {t.common.check}
            </button>
          )}
        </div>
      </section>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => completeLesson(lessonId)}
          disabled={done}
          className={`btn ${done ? "bg-good-soft text-good" : "btn-primary"} px-6 py-3 text-lg disabled:opacity-100`}
        >
          <CheckIcon />
          {done ? t.learn.markedComplete : t.learn.markComplete}
        </button>
      </div>
    </>
  );
}

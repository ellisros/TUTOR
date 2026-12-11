"use client";

import Link from "next/link";
import { ClockIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { assessments, questionById } from "@/lib/content";
import { subjectById } from "@/lib/content/catalogue";
import type { Assessment } from "@/lib/content/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useProgress } from "@/lib/progress/store";

const KINDS: Assessment["kind"][] = ["topic", "unit", "mock"];

export function TestsView() {
  const { locale, t } = useI18n();
  const p = useProgress();

  return (
    <div className="space-y-10">
      <PageHeader title={t.tests.title} intro={t.tests.intro} />
      <p className="rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-ink-soft">{t.tests.practiceNotice}</p>

      {KINDS.map((kind) => {
        const list = assessments.filter((a) => a.kind === kind);
        return (
          <section key={kind}>
            <h2 className="mb-4 text-xl font-bold">{t.tests.kind[kind]}</h2>
            {!list.length && kind === "mock" && <p className="text-ink-soft">{t.tests.noMocks}</p>}
            <ul className="grid gap-4 md:grid-cols-2">
              {list.map((a) => {
                const marks = a.questionIds.reduce((s, id) => s + questionById.get(id)!.marks, 0);
                const best = p.attempts.filter((x) => x.assessmentId === a.id).reduce((m, x) => Math.max(m, x.score / x.max), -1);
                return (
                  <li key={a.id}>
                    <Link href={`/${locale}/tests/${a.id}`} className="card group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:shadow-lift">
                      <span className="eyebrow">{subjectById.get(a.subjectId)!.name[locale]}</span>
                      <h3 className="mt-1 font-sans text-lg font-bold tracking-normal group-hover:text-brand-strong">{a.title[locale]}</h3>
                      <p className="mt-1 flex-1 text-sm text-ink-soft">{a.description[locale]}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        <span className="chip bg-paper text-ink-soft">{fmt(t.tests.questions, { n: a.questionIds.length })}</span>
                        <span className="chip bg-paper text-ink-soft">{fmt(t.tests.totalMarks, { n: marks })}</span>
                        <span className="chip bg-paper text-ink-soft">
                          <ClockIcon className="size-3.5" />
                          {fmt(t.tests.timeLimit, { n: a.minutes })}
                        </span>
                        {best >= 0 && <span className="chip bg-good-soft text-good">{Math.round(best * 100)}%</span>}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

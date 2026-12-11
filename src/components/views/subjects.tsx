"use client";

import { useMemo, useState } from "react";
import { CheckIcon, PlusIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { lessonCountForQualification } from "@/lib/content";
import { qualifications, subjectById, subjects } from "@/lib/content/catalogue";
import { boardName, qualificationTitle } from "@/lib/content/labels";
import type { QualificationKind, SubjectArea } from "@/lib/content/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { toggleQualification, useProgress } from "@/lib/progress/store";

const KINDS: QualificationKind[] = ["gcse", "gcse-wales", "vocational"];
const KIND_STYLE: Record<QualificationKind, string> = {
  gcse: "bg-brand-soft text-brand-strong",
  "gcse-wales": "bg-bad-soft text-bad",
  vocational: "bg-sun-soft text-ink",
};

export function SubjectsView() {
  const { locale, t } = useI18n();
  const p = useProgress();
  const [kind, setKind] = useState<QualificationKind | "all">("all");
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale);
    const matches = qualifications.filter((qual) => {
      if (kind !== "all" && qual.kind !== kind) return false;
      if (!q) return true;
      const subject = subjectById.get(qual.subjectId)!;
      return [subject.name.en, subject.name.cy, qualificationTitle(qual, locale, t), boardName(qual, locale), qual.specCode ?? ""]
        .join(" ")
        .toLocaleLowerCase(locale)
        .includes(q);
    });
    const areas = [...new Set(subjects.map((s) => s.area))];
    return areas
      .map((area) => ({ area, items: matches.filter((m) => subjectById.get(m.subjectId)!.area === area) }))
      .filter((g) => g.items.length);
  }, [kind, query, locale, t]);

  return (
    <div>
      <PageHeader title={t.subjects.title} intro={t.subjects.intro} />

      <div className="sticky top-[3.6rem] z-20 -mx-4 mb-6 space-y-3 bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.subjects.search}
          aria-label={t.subjects.search}
          className="field max-w-md"
        />
        <div role="group" aria-label={t.subjects.title} className="flex flex-wrap gap-2">
          {(["all", ...KINDS] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`chip border px-3.5 py-1.5 text-sm ${kind === k ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-soft hover:text-ink"}`}
            >
              {k === "all" ? t.subjects.all : t.subjects.kind[k]}
            </button>
          ))}
        </div>
        {kind !== "all" && t.subjects.kindNote[kind] && <p className="text-sm text-ink-soft">{t.subjects.kindNote[kind]}</p>}
      </div>

      <p className="mb-6 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-ink-soft">{t.subjects.unverified}</p>

      {!groups.length && <p className="text-ink-soft">{t.subjects.empty}</p>}

      <div className="space-y-10">
        {groups.map(({ area, items }) => (
          <section key={area}>
            <h2 className="mb-3 text-xl font-bold">{t.subjects.areas[area as SubjectArea]}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((qual) => {
                const selected = p.qualifications.includes(qual.id);
                const count = lessonCountForQualification(qual.id);
                return (
                  <li key={qual.id} className={`card flex flex-col gap-3 p-4 transition ${selected ? "ring-2 ring-brand" : ""}`}>
                    <div className="flex flex-wrap gap-1.5">
                      <span className={`chip ${KIND_STYLE[qual.kind]}`}>{t.subjects.kind[qual.kind]}</span>
                      <span className="chip bg-paper text-ink-soft">{boardName(qual, locale)}</span>
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-bold tracking-normal">{qualificationTitle(qual, locale, t)}</h3>
                      <p className="text-sm text-ink-soft">
                        {[qual.specCode && fmt(t.subjects.spec, { code: qual.specCode }), count ? fmt(t.subjects.lessonsReady, { n: count }) : t.subjects.noLessons]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleQualification(qual.id)}
                      className={`btn mt-auto self-start px-4 py-1.5 text-sm ${selected ? "btn-primary" : "btn-ghost"}`}
                    >
                      {selected ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4" />}
                      {selected ? t.subjects.selected : t.subjects.select}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

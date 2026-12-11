"use client";

import { ArrowDown, ArrowUp, CheckIcon, XIcon } from "./icons";
import { mark } from "@/lib/assess/mark";
import type { Answer, AnswerFor, Question } from "@/lib/content/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";

/** Deterministic shuffle so the server and browser agree on the order. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) | 0;
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Starting answer for question types that need one (ordering starts shuffled). */
export function initialAnswer(q: Question): Answer | undefined {
  if (q.kind !== "order") return undefined;
  const ids = q.items.map((i) => i.id);
  const shuffled = seededShuffle(ids, q.id);
  // Never start in the correct order.
  return shuffled.every((id, i) => id === ids[i]) ? [...ids.slice(1), ids[0]] : shuffled;
}

type Props = {
  q: Question;
  answer: Answer | undefined;
  onChange: (a: Answer) => void;
  /** Show marks, the correct answer and the explanation. */
  reveal?: boolean;
  number?: number;
};

export function QuestionView({ q, answer, onChange, reveal = false, number }: Props) {
  const { locale, t } = useI18n();
  const score = mark(q, answer);
  const locked = reveal && q.kind !== "written";

  const optionStyle = (state: "idle" | "picked" | "right" | "wrong") =>
    ({
      idle: "border-line bg-surface hover:border-ink-soft",
      picked: "border-brand bg-brand-soft",
      right: "border-good bg-good-soft",
      wrong: "border-bad bg-bad-soft",
    })[state];

  return (
    <fieldset className="space-y-4">
      <legend className="w-full">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
          {number !== undefined && <span className="font-bold text-ink">{number}.</span>}
          <span>{q.marks === 1 ? t.common.mark : fmt(t.common.marks, { n: q.marks })}</span>
          {reveal && (
            <span className={`chip ${score === q.marks ? "bg-good-soft text-good" : score > 0 ? "bg-sun-soft text-ink" : "bg-bad-soft text-bad"}`}>
              {score}/{q.marks}
            </span>
          )}
        </div>
        <p className="text-lg font-semibold leading-snug">{q.prompt[locale]}</p>
        {q.kind === "multi" && <p className="mt-1 text-sm text-ink-soft">{t.tests.selectAll}</p>}
        {q.kind === "order" && <p className="mt-1 text-sm text-ink-soft">{t.tests.orderHelp}</p>}
        {q.kind === "match" && <p className="mt-1 text-sm text-ink-soft">{t.tests.matchHelp}</p>}
      </legend>

      {(q.kind === "mcq" || q.kind === "multi") && (
        <div className="grid gap-2">
          {q.options.map((o) => {
            const multi = q.kind === "multi";
            const picked = multi ? ((answer as string[] | undefined) ?? []).includes(o.id) : answer === o.id;
            const isRight = multi ? q.answers.includes(o.id) : q.answer === o.id;
            const state = reveal ? (isRight ? "right" : picked ? "wrong" : "idle") : picked ? "picked" : "idle";
            return (
              <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 transition ${optionStyle(state)} ${locked ? "cursor-default" : ""}`}>
                <input
                  type={multi ? "checkbox" : "radio"}
                  name={q.id}
                  checked={picked}
                  disabled={locked}
                  onChange={() => {
                    if (!multi) return onChange(o.id);
                    const cur = (answer as string[] | undefined) ?? [];
                    onChange(picked ? cur.filter((x) => x !== o.id) : [...cur, o.id]);
                  }}
                  className="size-5 accent-[var(--color-brand)]"
                />
                <span className="flex-1">{o.text[locale]}</span>
                {reveal && isRight && <CheckIcon className="size-5 text-good" />}
                {reveal && picked && !isRight && <XIcon className="size-5 text-bad" />}
              </label>
            );
          })}
        </div>
      )}

      {q.kind === "numeric" && (
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            inputMode="decimal"
            value={(answer as string | undefined) ?? ""}
            disabled={locked}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t.tests.numberPlaceholder}
            aria-label={q.prompt[locale]}
            className={`field max-w-48 font-semibold ${reveal ? (score ? "border-good" : "border-bad") : ""}`}
          />
          {q.unit && <span className="text-ink-soft">{fmt(t.tests.unit, { unit: q.unit[locale] })}</span>}
          {reveal && !score && (
            <span className="chip bg-good-soft text-good">
              {t.learn.answer}: {q.answer}
              {q.unit ? ` ${q.unit[locale]}` : ""}
            </span>
          )}
        </div>
      )}

      {q.kind === "match" && (
        <div className="grid gap-2">
          {q.pairs.map((pair) => {
            const chosen = (answer as AnswerFor<"match"> | undefined)?.[pair.id] ?? "";
            const right = chosen === pair.id;
            return (
              <div key={pair.id} className={`grid items-center gap-2 rounded-2xl border-2 px-4 py-3 sm:grid-cols-[10rem_1fr] ${reveal ? (right ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : "border-line bg-surface"}`}>
                <span className="font-semibold">{pair.left[locale]}</span>
                <select
                  value={chosen}
                  disabled={locked}
                  aria-label={pair.left[locale]}
                  onChange={(e) => onChange({ ...((answer as AnswerFor<"match">) ?? {}), [pair.id]: e.target.value })}
                  className="field py-2"
                >
                  <option value="">{t.tests.choose}</option>
                  {seededShuffle(q.pairs, q.id).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.right[locale]}
                    </option>
                  ))}
                </select>
                {reveal && !right && <span className="text-sm text-good sm:col-start-2">{pair.right[locale]}</span>}
              </div>
            );
          })}
        </div>
      )}

      {q.kind === "order" && (
        <ol className="grid gap-2">
          {((answer as string[] | undefined) ?? q.items.map((i) => i.id)).map((id, idx, list) => {
            const item = q.items.find((i) => i.id === id)!;
            const right = q.items[idx].id === id;
            const move = (dir: -1 | 1) => {
              const next = [...list];
              [next[idx], next[idx + dir]] = [next[idx + dir], next[idx]];
              onChange(next);
            };
            return (
              <li key={id} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-2.5 ${reveal ? (right ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : "border-line bg-surface"}`}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-sm font-bold">{idx + 1}</span>
                <span className="flex-1">{item.text[locale]}</span>
                {!locked && (
                  <span className="flex gap-1">
                    <button type="button" disabled={idx === 0} onClick={() => move(-1)} aria-label={`${t.tests.moveUp}: ${item.text[locale]}`} className="rounded-full p-1.5 hover:bg-paper disabled:opacity-30">
                      <ArrowUp className="size-4" />
                    </button>
                    <button type="button" disabled={idx === list.length - 1} onClick={() => move(1)} aria-label={`${t.tests.moveDown}: ${item.text[locale]}`} className="rounded-full p-1.5 hover:bg-paper disabled:opacity-30">
                      <ArrowDown className="size-4" />
                    </button>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {q.kind === "written" && (
        <div className="space-y-4">
          <textarea
            value={(answer as AnswerFor<"written"> | undefined)?.text ?? ""}
            readOnly={reveal}
            onChange={(e) => onChange({ text: e.target.value, ticked: (answer as AnswerFor<"written"> | undefined)?.ticked ?? [] })}
            placeholder={t.tests.writePlaceholder}
            aria-label={q.prompt[locale]}
            rows={5}
            className="field leading-relaxed"
          />
          {reveal && (
            <div className="rounded-2xl border border-line bg-paper p-4">
              <p className="font-bold">{t.tests.markScheme}</p>
              <p className="mb-3 text-sm text-ink-soft">{t.tests.selfMark}</p>
              <ul className="space-y-2">
                {q.markScheme[locale].map((point, i) => {
                  const cur = (answer as AnswerFor<"written"> | undefined) ?? { text: "", ticked: [] };
                  const on = cur.ticked.includes(i);
                  return (
                    <li key={i}>
                      <label className="flex cursor-pointer gap-3">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => onChange({ ...cur, ticked: on ? cur.ticked.filter((x) => x !== i) : [...cur.ticked, i] })}
                          className="mt-1 size-5 shrink-0 accent-[var(--color-good)]"
                        />
                        <span>{point}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 font-bold">{t.tests.modelAnswer}</p>
              <p className="text-ink-soft">{q.modelAnswer[locale]}</p>
            </div>
          )}
        </div>
      )}

      {reveal && (
        <p className="rounded-2xl bg-brand-soft/60 px-4 py-3 text-[0.975rem]">
          <strong>{t.tests.explanation}: </strong>
          {q.explanation[locale]}
        </p>
      )}
    </fieldset>
  );
}

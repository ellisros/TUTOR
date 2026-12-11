"use client";

import { useSyncExternalStore } from "react";
import type { Block } from "@/lib/content/types";
import type { Messages } from "@/lib/i18n/messages";
import { LessonBlocks } from "./lesson-blocks";

type Level = "standard" | "simple";
const KEY = "tutor-reading-level";
const listeners = new Set<() => void>();

const read = (): Level => (localStorage.getItem(KEY) === "simple" ? "simple" : "standard");
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
function setLevel(level: Level) {
  localStorage.setItem(KEY, level);
  listeners.forEach((fn) => fn());
}

/** Shows a lesson at the reader's chosen level. The choice is remembered across lessons and languages. */
export function LessonReader({ standard, simple, t }: { standard: Block[]; simple?: Block[]; t: Messages }) {
  const level = useSyncExternalStore(subscribe, read, () => "standard" as Level);
  if (!simple) return <LessonBlocks blocks={standard} t={t} />;
  const options: [Level, string][] = [
    ["standard", t.learn.levelStandard],
    ["simple", t.learn.levelSimple],
  ];
  return (
    <>
      <div role="group" aria-label={t.learn.levelLabel} className="mb-8 inline-flex rounded-full bg-surface p-1 ring-1 ring-line">
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={level === value}
            onClick={() => setLevel(value)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${level === value ? "bg-brand text-white" : "text-ink-soft hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <LessonBlocks blocks={level === "simple" ? simple : standard} t={t} />
    </>
  );
}

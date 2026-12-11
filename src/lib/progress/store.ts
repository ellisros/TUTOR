"use client";

import { useSyncExternalStore } from "react";
import { review, type CardState } from "@/lib/srs";
import * as remote from "./remote";

// All progress is keyed by content ids, never by language, so switching between
// English and Welsh keeps everything. The browser copy is the working copy; when
// someone is signed in, each change is also written to Supabase.

export type LessonProgress = { completedAt?: string; quizScore?: number; quizMax?: number; updatedAt: string };
export type UserCard = { id: string; front: string; back: string };
export type Deck = {
  id: string;
  title: string;
  subjectId?: string;
  source: "manual" | "paste" | "upload" | "ai";
  cards: UserCard[];
  createdAt: string;
  updatedAt: string;
};
export type Attempt = {
  id: string;
  assessmentId: string;
  timed: boolean;
  startedAt: string;
  finishedAt: string;
  score: number;
  max: number;
  byTopic: Record<string, { score: number; max: number }>;
  answers: Record<string, unknown>;
};

export type Progress = {
  /** Supabase user id this data belongs to, or null for a guest. */
  owner: string | null;
  qualifications: string[];
  lessons: Record<string, LessonProgress>;
  cards: Record<string, CardState>;
  decks: Record<string, Deck>;
  attempts: Attempt[];
};

const KEY = "tutor-progress-v1";
export const EMPTY: Progress = { owner: null, qualifications: [], lessons: {}, cards: {}, decks: {}, attempts: [] };

let state: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // Corrupt storage: start fresh rather than crash.
  }
}

export function setProgress(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode). Progress still works for this session.
  }
  listeners.forEach((l) => l());
}

export const getProgress = () => (load(), state);

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep tabs in step with each other.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress, () => EMPTY);
}

const now = () => new Date().toISOString();

// ---------- Mutations ----------

export function toggleQualification(id: string) {
  const p = getProgress();
  const on = !p.qualifications.includes(id);
  setProgress({ ...p, qualifications: on ? [...p.qualifications, id] : p.qualifications.filter((q) => q !== id) });
  remote.setQualification(id, on);
}

export function completeLesson(lessonId: string) {
  const p = getProgress();
  const entry: LessonProgress = { ...p.lessons[lessonId], completedAt: p.lessons[lessonId]?.completedAt ?? now(), updatedAt: now() };
  setProgress({ ...p, lessons: { ...p.lessons, [lessonId]: entry } });
  remote.upsertLesson(lessonId, entry);
}

export function saveQuizScore(lessonId: string, score: number, max: number) {
  const p = getProgress();
  const prev = p.lessons[lessonId];
  // Keep the best score.
  if (prev?.quizScore !== undefined && prev.quizScore >= score) return;
  const entry: LessonProgress = { ...prev, quizScore: score, quizMax: max, updatedAt: now() };
  setProgress({ ...p, lessons: { ...p.lessons, [lessonId]: entry } });
  remote.upsertLesson(lessonId, entry);
}

export function reviewCard(cardId: string, knew: boolean) {
  const p = getProgress();
  const next = review(p.cards[cardId], knew);
  setProgress({ ...p, cards: { ...p.cards, [cardId]: next } });
  remote.upsertCardState(cardId, next);
}

export function saveDeck(deck: Deck) {
  const p = getProgress();
  const next = { ...deck, updatedAt: now() };
  setProgress({ ...p, decks: { ...p.decks, [deck.id]: next } });
  remote.upsertDeck(next);
}

export function deleteDeck(id: string) {
  const p = getProgress();
  const decks = { ...p.decks };
  const cards = { ...p.cards };
  for (const c of decks[id]?.cards ?? []) delete cards[c.id];
  delete decks[id];
  setProgress({ ...p, decks, cards });
  remote.deleteDeck(id);
}

export function addAttempt(attempt: Attempt) {
  const p = getProgress();
  setProgress({ ...p, attempts: [attempt, ...p.attempts] });
  remote.insertAttempt(attempt);
}

const noop = () => () => {};
/** False during server render and hydration, true once browser progress is available. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

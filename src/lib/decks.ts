import { lessonById, lessonCardId, lessons, lessonTerms } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import type { Progress } from "@/lib/progress/store";
import { isDue } from "@/lib/srs";

export type StudyCard = { id: string; front: string; back: string };
export type StudyDeck = { id: string; title: string; kind: "lesson" | "user"; cards: StudyCard[] };

const LESSON_PREFIX = "lesson-";

function lessonDeck(lessonId: string, locale: Locale): StudyDeck | null {
  const lesson = lessonById.get(lessonId);
  if (!lesson) return null;
  return {
    id: LESSON_PREFIX + lesson.id,
    title: lesson.title[locale],
    kind: "lesson",
    cards: lessonTerms(lesson, locale).map((term) => ({ id: lessonCardId(lesson.id, term.id), front: term.term, back: term.def })),
  };
}

export function lessonDecks(locale: Locale, subjectIds?: Set<string>): StudyDeck[] {
  return lessons
    .filter((l) => !subjectIds || subjectIds.has(l.subjectId))
    .map((l) => lessonDeck(l.id, locale)!);
}

export function userDecks(p: Progress): StudyDeck[] {
  return Object.values(p.decks)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((d) => ({ id: d.id, title: d.title, kind: "user", cards: d.cards }));
}

export function findDeck(id: string, p: Progress, locale: Locale): StudyDeck | null {
  if (id.startsWith(LESSON_PREFIX)) return lessonDeck(id.slice(LESSON_PREFIX.length), locale);
  return userDecks(p).find((d) => d.id === id) ?? null;
}

/** Cards studied before and now due again. New cards are counted separately. */
export const dueCards = (deck: StudyDeck, p: Progress, now?: Date) =>
  deck.cards.filter((c) => p.cards[c.id] && isDue(p.cards[c.id], now));
export const newCards = (deck: StudyDeck, p: Progress) => deck.cards.filter((c) => !p.cards[c.id]);

/** Every studied card that is due, across all decks, for the "review due" session. */
export function allDueDeck(p: Progress, locale: Locale, title: string): StudyDeck {
  const decks = [...lessonDecks(locale), ...userDecks(p)];
  return { id: "due", title, kind: "user", cards: decks.flatMap((d) => dueCards(d, p)) };
}

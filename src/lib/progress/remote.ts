import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardState } from "@/lib/srs";
import type { Attempt, Deck, LessonProgress } from "./store";

// Writes each local change to Supabase while someone is signed in. Writes are
// fire-and-forget: the browser copy stays correct if one fails, and the next
// sign-in sync pushes everything again.

let session: { db: SupabaseClient; userId: string } | null = null;
let onError: (e: unknown) => void = () => {};

export function setSession(next: typeof session, errorHandler?: (e: unknown) => void) {
  session = next;
  if (errorHandler) onError = errorHandler;
}

function run(fn: (db: SupabaseClient, userId: string) => PromiseLike<{ error: unknown }>) {
  if (!session) return;
  fn(session.db, session.userId).then(({ error }) => error && onError(error), onError);
}

export const lessonRow = (userId: string, lessonId: string, p: LessonProgress) => ({
  user_id: userId,
  lesson_id: lessonId,
  completed_at: p.completedAt ?? null,
  quiz_score: p.quizScore ?? null,
  quiz_max: p.quizMax ?? null,
  updated_at: p.updatedAt,
});

export const cardStateRow = (userId: string, cardId: string, s: CardState) => ({
  user_id: userId,
  card_id: cardId,
  level: s.level,
  due_at: s.due,
  reviews: s.reviews,
  lapses: s.lapses,
  updated_at: s.updatedAt,
});

export const attemptRow = (userId: string, a: Attempt) => ({
  id: a.id,
  user_id: userId,
  assessment_id: a.assessmentId,
  timed: a.timed,
  started_at: a.startedAt,
  finished_at: a.finishedAt,
  score: a.score,
  max_score: a.max,
  by_topic: a.byTopic,
  answers: a.answers,
});

export async function writeDeck(db: SupabaseClient, userId: string, d: Deck) {
  const { error } = await db.from("decks").upsert({
    id: d.id,
    user_id: userId,
    title: d.title,
    subject_id: d.subjectId ?? null,
    source: d.source,
    created_at: d.createdAt,
    updated_at: d.updatedAt,
  });
  if (error) return { error };
  const ids = d.cards.map((c) => c.id);
  const removed = await db
    .from("cards")
    .delete()
    .eq("deck_id", d.id)
    .not("id", "in", `(${ids.length ? ids.join(",") : "00000000-0000-0000-0000-000000000000"})`);
  if (removed.error) return removed;
  return db
    .from("cards")
    .upsert(d.cards.map((c, position) => ({ id: c.id, deck_id: d.id, user_id: userId, front: c.front, back: c.back, position })));
}

export const setQualification = (id: string, on: boolean) =>
  run((db, userId) =>
    on
      ? db.from("user_qualifications").upsert({ user_id: userId, qualification_id: id })
      : db.from("user_qualifications").delete().match({ user_id: userId, qualification_id: id }),
  );

export const upsertLesson = (lessonId: string, p: LessonProgress) =>
  run((db, userId) => db.from("lesson_progress").upsert(lessonRow(userId, lessonId, p)));

export const upsertCardState = (cardId: string, s: CardState) =>
  run((db, userId) => db.from("card_states").upsert(cardStateRow(userId, cardId, s)));

export const upsertDeck = (d: Deck) => run((db, userId) => writeDeck(db, userId, d));

export const deleteDeck = (id: string) => run((db) => db.from("decks").delete().eq("id", id));

export const insertAttempt = (a: Attempt) => run((db, userId) => db.from("test_attempts").insert(attemptRow(userId, a)));

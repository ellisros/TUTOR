"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";
import { mergeProgress } from "@/lib/progress/merge";
import * as remote from "@/lib/progress/remote";
import { EMPTY, getProgress, setProgress, type Deck, type Progress } from "@/lib/progress/store";
import { getBrowserClient } from "@/lib/supabase/client";

type SyncStatus = "off" | "syncing" | "synced" | "error";
type Auth = { configured: boolean; email: string | null; status: SyncStatus; signOut: () => Promise<void> };

const AuthContext = createContext<Auth>({ configured: false, email: null, status: "off", signOut: async () => {} });
export const useAuth = () => useContext(AuthContext);

async function pull(db: SupabaseClient, userId: string): Promise<Progress> {
  const [quals, lessons, states, decks, cards, attempts] = await Promise.all([
    db.from("user_qualifications").select("qualification_id"),
    db.from("lesson_progress").select("*"),
    db.from("card_states").select("*"),
    db.from("decks").select("*"),
    db.from("cards").select("*").order("position"),
    db.from("test_attempts").select("*").order("finished_at", { ascending: false }).limit(200),
  ]);
  const failed = [quals, lessons, states, decks, cards, attempts].find((r) => r.error);
  if (failed) throw failed.error;

  const deckMap: Record<string, Deck> = {};
  for (const d of decks.data!) {
    deckMap[d.id] = {
      id: d.id,
      title: d.title,
      subjectId: d.subject_id ?? undefined,
      source: d.source,
      cards: [],
      createdAt: d.created_at,
      updatedAt: d.updated_at,
    };
  }
  for (const c of cards.data!) deckMap[c.deck_id]?.cards.push({ id: c.id, front: c.front, back: c.back });

  return {
    owner: userId,
    qualifications: quals.data!.map((r) => r.qualification_id),
    lessons: Object.fromEntries(
      lessons.data!.map((r) => [
        r.lesson_id,
        { completedAt: r.completed_at ?? undefined, quizScore: r.quiz_score ?? undefined, quizMax: r.quiz_max ?? undefined, updatedAt: r.updated_at },
      ]),
    ),
    cards: Object.fromEntries(
      states.data!.map((r) => [r.card_id, { level: r.level, due: r.due_at, reviews: r.reviews, lapses: r.lapses, updatedAt: r.updated_at }]),
    ),
    decks: deckMap,
    attempts: attempts.data!.map((r) => ({
      id: r.id,
      assessmentId: r.assessment_id,
      timed: r.timed,
      startedAt: r.started_at,
      finishedAt: r.finished_at,
      score: r.score,
      max: r.max_score,
      byTopic: r.by_topic,
      answers: r.answers,
    })),
  };
}

async function push(db: SupabaseClient, userId: string, p: Progress) {
  const results = await Promise.all([
    p.qualifications.length &&
      db.from("user_qualifications").upsert(p.qualifications.map((q) => ({ user_id: userId, qualification_id: q }))),
    Object.keys(p.lessons).length &&
      db.from("lesson_progress").upsert(Object.entries(p.lessons).map(([id, l]) => remote.lessonRow(userId, id, l))),
    Object.keys(p.cards).length &&
      db.from("card_states").upsert(Object.entries(p.cards).map(([id, s]) => remote.cardStateRow(userId, id, s))),
    p.attempts.length && db.from("test_attempts").upsert(p.attempts.map((a) => remote.attemptRow(userId, a))),
    ...Object.values(p.decks).map((d) => remote.writeDeck(db, userId, d)),
  ]);
  const failed = results.find((r) => r && r.error);
  if (failed) throw failed.error;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<SyncStatus>("off");
  const db = getBrowserClient();

  useEffect(() => {
    if (!db) return;
    let currentUser: string | null = null;

    const { data } = db.auth.onAuthStateChange((event, session) => {
      const user = session?.user ?? null;
      setEmail(user?.email ?? null);
      if (!user) {
        remote.setSession(null);
        setStatus("off");
        // Clear on sign-out so the next person on a shared computer starts clean.
        if (event === "SIGNED_OUT") setProgress(EMPTY);
        currentUser = null;
        return;
      }
      if (currentUser === user.id) return;
      currentUser = user.id;
      setStatus("syncing");
      // Defer: Supabase recommends not awaiting other calls inside this callback.
      setTimeout(async () => {
        try {
          let local = getProgress();
          if (local.owner && local.owner !== user.id) local = EMPTY; // another account's data
          const merged = mergeProgress(local, await pull(db, user.id));
          setProgress(merged);
          await push(db, user.id, merged);
          remote.setSession({ db, userId: user.id }, () => setStatus("error"));
          setStatus("synced");
        } catch (e) {
          console.error("Progress sync failed", e);
          setStatus("error");
        }
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [db]);

  const signOut = async () => {
    await db?.auth.signOut();
  };

  return <AuthContext.Provider value={{ configured: !!db, email, status, signOut }}>{children}</AuthContext.Provider>;
}

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, CheckIcon, TrashIcon } from "@/components/icons";
import { allDueDeck, dueCards, findDeck, newCards, type StudyCard, type StudyDeck } from "@/lib/decks";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { deleteDeck, getProgress, reviewCard, useHydrated, useProgress } from "@/lib/progress/store";

export function StudyView({ deckId }: { deckId: string }) {
  const { locale, t } = useI18n();
  const hydrated = useHydrated();
  const p = useProgress();
  // Your own decks are unknown at build time, so they open on the shared "custom" route with ?id=.
  const queryId = useSearchParams().get("id") ?? "";
  const id = deckId === "custom" ? queryId : deckId;
  const deck = id === "due" ? allDueDeck(p, locale, t.flashcards.reviewDue) : findDeck(id, p, locale);
  const back = `/${locale}/flashcards`;

  if (!hydrated) return <p className="text-ink-soft">{t.common.loading}</p>;
  if (!deck) {
    return (
      <Link href={back} className="btn btn-ghost">
        <ArrowLeft className="size-4" /> {t.nav.flashcards}
      </Link>
    );
  }
  // Remount the session when the language changes so card text matches.
  return <Session key={`${deck.id}-${locale}`} deck={deck} />;
}

function Session({ deck }: { deck: StudyDeck }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const back = `/${locale}/flashcards`;
  const start = (all: boolean) => {
    const p = getProgress();
    return all ? [...deck.cards] : [...dueCards(deck, p), ...newCards(deck, p)];
  };
  const [queue, setQueue] = useState<StudyCard[]>(() => start(false));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState({ know: 0, struggle: 0 });
  const [requeued, setRequeued] = useState<Set<string>>(new Set());

  const card = queue[index];
  const finished = queue.length > 0 && index >= queue.length;

  const answer = useCallback(
    (knew: boolean) => {
      if (!card || !flipped) return;
      reviewCard(card.id, knew);
      setTally((x) => (knew ? { ...x, know: x.know + 1 } : { ...x, struggle: x.struggle + 1 }));
      // Show a struggled card once more at the end of this session.
      if (!knew && !requeued.has(card.id)) {
        setQueue((q) => [...q, card]);
        setRequeued((s) => new Set(s).add(card.id));
      }
      setFlipped(false);
      setIndex((i) => i + 1);
    },
    [card, flipped, requeued],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "1") answer(false);
      else if (e.key === "2") answer(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer]);

  const header = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <Link href={back} className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" /> {t.nav.flashcards}
        </Link>
        <h1 className="mt-1 text-2xl sm:text-3xl">{deck.title}</h1>
      </div>
      {deck.kind === "user" && deck.id !== "due" && (
        <button
          type="button"
          className="btn btn-ghost text-sm text-bad"
          onClick={() => {
            if (confirm(t.flashcards.confirmDelete)) {
              deleteDeck(deck.id);
              router.push(back);
            }
          }}
        >
          <TrashIcon className="size-4" /> {t.flashcards.deleteDeck}
        </button>
      )}
    </div>
  );

  if (!queue.length) {
    return (
      <div className="mx-auto max-w-2xl">
        {header}
        <div className="card p-8 text-center">
          <p className="text-lg text-ink-soft">{t.flashcards.nothingDue}</p>
          <button type="button" className="btn btn-primary mt-5" onClick={() => setQueue(start(true))}>
            {t.flashcards.studyAll}
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl">
        {header}
        <div className="card pop-in p-8 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-good text-white">
            <CheckIcon className="size-8" />
          </span>
          <h2 className="mt-4 text-3xl">{t.flashcards.sessionDone}</h2>
          <p className="mt-2 text-lg text-ink-soft">{fmt(t.flashcards.sessionSummary, tally)}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href={back} className="btn btn-ghost">
              {t.common.done}
            </Link>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQueue(start(true));
                setIndex(0);
                setTally({ know: 0, struggle: 0 });
                setRequeued(new Set());
              }}
            >
              {t.flashcards.studyAll}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {header}
      <div className="mb-4 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface ring-1 ring-line" aria-hidden>
          <div className="h-full rounded-full bg-sun transition-all duration-500" style={{ width: `${(index / queue.length) * 100}%` }} />
        </div>
        <span className="text-sm font-semibold text-ink-soft">{fmt(t.flashcards.progressLabel, { n: index + 1, total: queue.length })}</span>
      </div>

      <button
        // New key per card, so the next card starts face up instead of animating back and showing its answer.
        key={index}
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? card.back : `${card.front}. ${t.flashcards.flip}`}
        aria-live="polite"
        className="flip block w-full text-left"
      >
        <div className={`flip-inner h-72 sm:h-80 ${flipped ? "is-flipped" : ""}`}>
          <div className="flip-face card flex flex-col items-center justify-center p-8 text-center shadow-lift">
            <p className="font-sans text-3xl font-bold sm:text-4xl">{card.front}</p>
            <p className="mt-6 text-sm text-ink-soft">{t.flashcards.flip}</p>
          </div>
          <div className="flip-face flip-back card flex items-center justify-center overflow-auto border-brand bg-brand-soft/40 p-8 text-center shadow-lift">
            <p className="text-xl leading-relaxed sm:text-2xl">{card.back}</p>
          </div>
        </div>
      </button>

      <div className={`mt-6 grid grid-cols-2 gap-3 transition-opacity ${flipped ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <button type="button" tabIndex={flipped ? 0 : -1} onClick={() => answer(false)} className="btn border-2 border-accent bg-accent-soft py-4 text-lg text-accent hover:bg-accent hover:text-white">
          {t.flashcards.struggle}
        </button>
        <button type="button" tabIndex={flipped ? 0 : -1} onClick={() => answer(true)} className="btn btn-primary py-4 text-lg">
          {t.flashcards.know}
        </button>
      </div>
      <p className="mt-5 hidden text-center text-sm text-ink-soft sm:block">{t.flashcards.keyboardHint}</p>
    </div>
  );
}

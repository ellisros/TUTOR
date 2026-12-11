"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DeckCreator } from "@/components/deck-creator";
import { PlusIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { qualificationById } from "@/lib/content/catalogue";
import { allDueDeck, dueCards, lessonDecks, newCards, userDecks, type StudyDeck } from "@/lib/decks";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useProgress, type Progress } from "@/lib/progress/store";

function DeckTile({ deck, p, href }: { deck: StudyDeck; p: Progress; href: string }) {
  const { t } = useI18n();
  const due = dueCards(deck, p).length;
  const fresh = newCards(deck, p).length;
  return (
    <li>
      <Link href={href} className="card group relative block h-full p-5 transition hover:-translate-y-1 hover:shadow-lift">
        {/* Stacked-card edge */}
        <span aria-hidden className="absolute inset-x-4 -bottom-1.5 -z-10 h-4 rounded-b-2xl border border-line bg-surface" />
        <h3 className="font-sans text-lg font-bold tracking-normal group-hover:text-brand-strong">{deck.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{fmt(t.flashcards.cards, { n: deck.cards.length })}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {due > 0 && <span className="chip bg-accent-soft text-accent">{fmt(t.flashcards.due, { n: due })}</span>}
          {fresh > 0 && <span className="chip bg-paper text-ink-soft">{fmt(t.flashcards.newCards, { n: fresh })}</span>}
        </div>
      </Link>
    </li>
  );
}

export function FlashcardsView() {
  const { locale, t } = useI18n();
  const p = useProgress();
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const base = `/${locale}/flashcards`;

  const mySubjects = new Set(p.qualifications.map((id) => qualificationById.get(id)?.subjectId).filter((s): s is string => !!s));
  const lessonList = lessonDecks(locale, mySubjects.size ? mySubjects : undefined);
  const mine = userDecks(p);
  const due = allDueDeck(p, locale, t.flashcards.reviewDue).cards.length;

  return (
    <div className="space-y-10">
      <PageHeader title={t.flashcards.title} intro={t.flashcards.intro}>
        {!creating && (
          <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
            <PlusIcon className="size-4" /> {t.flashcards.newDeck}
          </button>
        )}
      </PageHeader>

      {creating && <DeckCreator onDone={(id) => (setCreating(false), id && router.push(`${base}/custom?id=${id}`))} />}

      {due > 0 && (
        <Link href={`${base}/due`} className="card flex items-center justify-between gap-4 border-accent bg-accent-soft/60 p-5 transition hover:shadow-lift">
          <span>
            <span className="eyebrow block text-accent">{t.flashcards.reviewDue}</span>
            <span className="font-sans text-2xl font-bold">{fmt(t.flashcards.cards, { n: due })}</span>
          </span>
          <span className="btn btn-primary">{t.flashcards.study}</span>
        </Link>
      )}

      <section>
        <h2 className="mb-4 text-xl font-bold">{t.flashcards.yourDecks}</h2>
        {mine.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((d) => (
              <DeckTile key={d.id} deck={d} p={p} href={`${base}/custom?id=${d.id}`} />
            ))}
          </ul>
        ) : (
          <p className="text-ink-soft">{t.flashcards.empty}</p>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">{t.flashcards.lessonDecks}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lessonList.map((d) => (
            <DeckTile key={d.id} deck={d} p={p} href={`${base}/${d.id}`} />
          ))}
        </ul>
      </section>
    </div>
  );
}

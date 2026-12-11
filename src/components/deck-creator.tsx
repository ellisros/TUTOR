"use client";

import { useState } from "react";
import { PlusIcon, TrashIcon } from "./icons";
import { parseCsv, parseNotes, type DraftCard } from "@/lib/cards/parse";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { saveDeck, type Deck } from "@/lib/progress/store";

type Method = Deck["source"];
const METHODS: Method[] = ["manual", "paste", "upload", "ai"];
const MAX_FILE_BYTES = 1_000_000;

export function DeckCreator({ onDone }: { onDone: (deckId?: string) => void }) {
  const { locale, t } = useI18n();
  const [method, setMethod] = useState<Method>("manual");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [cards, setCards] = useState<DraftCard[]>([{ front: "", back: "" }]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const filled = cards.filter((c) => c.front.trim() && c.back.trim());
  const replaceCards = (list: DraftCard[]) => setCards(list.length ? list : [{ front: "", back: "" }]);

  async function readFile(file: File) {
    setError("");
    if (file.size > MAX_FILE_BYTES || !/\.(txt|md|csv)$/i.test(file.name)) return setError(t.flashcards.uploadHelp);
    const text = await file.text();
    replaceCards(file.name.toLowerCase().endsWith(".csv") ? parseCsv(text) : parseNotes(text));
    if (!title) setTitle(file.name.replace(/\.[^.]+$/, ""));
  }

  async function generate() {
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: notes, locale }),
      });
      // A missing route means the static site, which has no AI.
      const data = await res.json().catch(() => ({ error: res.status === 404 ? "not_configured" : "" }));
      if (!res.ok) throw new Error(data.error);
      replaceCards(data.cards);
    } catch (e) {
      const code = (e as Error).message;
      setError(code === "not_configured" ? t.tutor.notConfigured : code === "sign_in" ? t.tutor.signInRequired : t.tutor.error);
    } finally {
      setBusy(false);
    }
  }

  function save() {
    if (!title.trim()) return setError(t.flashcards.needTitle);
    if (!filled.length) return setError(t.flashcards.needCards);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    saveDeck({
      id,
      title: title.trim().slice(0, 200),
      source: method,
      cards: filled.map((c) => ({ id: crypto.randomUUID(), front: c.front.trim(), back: c.back.trim() })),
      createdAt: now,
      updatedAt: now,
    });
    onDone(id);
  }

  return (
    <section className="card pop-in space-y-5 p-5 sm:p-7" aria-labelledby="new-deck">
      <h2 id="new-deck" className="text-2xl font-bold">
        {t.flashcards.newDeck}
      </h2>

      <label className="block">
        <span className="mb-1.5 block font-semibold">{t.flashcards.deckTitle}</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.flashcards.deckTitlePlaceholder} className="field" maxLength={200} />
      </label>

      <div role="tablist" className="flex flex-wrap gap-2">
        {METHODS.map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={method === m}
            onClick={() => (setMethod(m), setError(""))}
            className={`chip border px-3.5 py-1.5 text-sm ${method === m ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-soft hover:text-ink"}`}
          >
            {t.flashcards.method[m]}
          </button>
        ))}
      </div>

      {method === "paste" && (
        <div className="space-y-2">
          <p className="text-sm text-ink-soft">{t.flashcards.pasteHelp}</p>
          <textarea
            rows={6}
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              replaceCards(parseNotes(e.target.value));
            }}
            placeholder={t.flashcards.pastePlaceholder}
            aria-label={t.flashcards.method.paste}
            className="field font-mono text-sm"
          />
        </div>
      )}

      {method === "upload" && (
        <div className="space-y-2">
          <p className="text-sm text-ink-soft">{t.flashcards.uploadHelp}</p>
          <input
            type="file"
            accept=".txt,.md,.csv,text/plain,text/markdown,text/csv"
            onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])}
            aria-label={t.flashcards.method.upload}
            className="block text-sm file:mr-3 file:rounded-full file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:font-semibold file:text-brand-strong"
          />
        </div>
      )}

      {method === "ai" && (
        <div className="space-y-2">
          <p className="text-sm text-ink-soft">{t.flashcards.aiHelp}</p>
          <textarea rows={6} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={12000} aria-label={t.flashcards.method.ai} className="field text-sm" />
          <button type="button" className="btn btn-primary" disabled={busy || !notes.trim()} onClick={generate}>
            {busy ? t.common.loading : t.flashcards.generate}
          </button>
        </div>
      )}

      <div className="space-y-2">
        <p className="text-sm font-semibold text-ink-soft">
          {fmt(t.flashcards.found, { n: filled.length })}
          {method === "ai" && filled.length > 0 && <span className="ml-2 chip bg-sun-soft text-ink">{t.flashcards.aiLabel}</span>}
        </p>
        <ol className="space-y-2">
          {cards.map((c, i) => (
            <li key={i} className="grid gap-2 rounded-lg bg-paper p-3 sm:grid-cols-[1fr_1.6fr_auto]">
              <input
                value={c.front}
                onChange={(e) => setCards(cards.map((x, j) => (j === i ? { ...x, front: e.target.value } : x)))}
                placeholder={t.flashcards.front}
                aria-label={`${t.flashcards.front} ${i + 1}`}
                className="field py-2"
              />
              <input
                value={c.back}
                onChange={(e) => setCards(cards.map((x, j) => (j === i ? { ...x, back: e.target.value } : x)))}
                placeholder={t.flashcards.back}
                aria-label={`${t.flashcards.back} ${i + 1}`}
                className="field py-2"
              />
              <button
                type="button"
                onClick={() => replaceCards(cards.filter((_, j) => j !== i))}
                aria-label={`${t.flashcards.removeCard} ${i + 1}`}
                className="justify-self-end rounded-full p-2 text-ink-soft hover:bg-bad-soft hover:text-bad"
              >
                <TrashIcon />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setCards([...cards, { front: "", back: "" }])} className="btn btn-ghost text-sm">
          <PlusIcon className="size-4" /> {t.flashcards.addCard}
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-bad-soft px-4 py-3 text-bad">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3 border-t border-line pt-5">
        <button type="button" onClick={save} className="btn btn-primary">
          {t.flashcards.createDeck}
        </button>
        <button type="button" onClick={() => onDone()} className="btn btn-ghost">
          {t.common.cancel}
        </button>
      </div>
    </section>
  );
}

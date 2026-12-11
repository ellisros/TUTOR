"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SparkIcon } from "@/components/icons";
import { PageHeader } from "@/components/shell";
import { lessonById, lessons, questionById } from "@/lib/content";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";

type Msg = { role: "user" | "assistant"; content: string };

/** Minimal formatting for replies: paragraphs, "- " bullet lines and **bold**. */
function Reply({ text }: { text: string }) {
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
  return (
    <div className="space-y-3">
      {text.split(/\n{2,}/).map((block, i) => {
        const lines = block.split("\n");
        if (lines.every((l) => /^\s*([-*•]|\d+[.)])\s/.test(l))) {
          return (
            <ul key={i} className="list-disc space-y-1 pl-5">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*([-*•]|\d+[.)])\s/, ""))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="whitespace-pre-wrap">
            {inline(block.replace(/^#+\s*/gm, ""))}
          </p>
        );
      })}
    </div>
  );
}

/** Opens the tutor on a lesson or test question named in the URL (?lesson= or ?question=). */
export function TutorFromQuery() {
  const { locale, t } = useI18n();
  const sp = useSearchParams();
  const question = questionById.get(sp.get("question") ?? "");
  // A question from a test opens the tutor on the lesson that quizzes it, if there is one.
  const lessonId = (lessonById.has(sp.get("lesson") ?? "") ? sp.get("lesson") : null) ?? (question && lessons.find((l) => l.quiz.includes(question.id))?.id);
  const draft = question ? fmt(t.tutor.explainQuestion, { prompt: question.prompt[locale] }) : "";
  return <TutorView key={`${lessonId}-${question?.id}`} initialLesson={lessonId ?? ""} initialDraft={draft} />;
}

export function TutorView({ initialLesson, initialDraft }: { initialLesson: string; initialDraft: string }) {
  const { locale, t } = useI18n();
  const [lessonId, setLessonId] = useState(initialLesson);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState(initialDraft);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" }), [messages]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setError("");
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setDraft("");
    setBusy(true);
    abort.current = new AbortController();
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Only the last 20 messages are sent, matching the server limit.
        body: JSON.stringify({ messages: history.slice(-20), locale, lessonId: lessonId || undefined }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) {
        const code = (await res.json().catch(() => ({}))).error;
        throw new Error(code === "not_configured" || res.status === 404 ? t.tutor.notConfigured : code === "sign_in" ? t.tutor.signInRequired : t.tutor.error);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error(t.tutor.error);
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError((e as Error).message || t.tutor.error);
        setMessages(history.slice(0, -1));
        setDraft(content);
      }
    } finally {
      setBusy(false);
    }
  }

  const starters = Object.values(t.tutor.starters);

  return (
    <div className="flex min-h-[calc(100dvh-12rem)] flex-col">
      <PageHeader title={t.tutor.title} intro={t.tutor.intro}>
        {messages.length > 0 && (
          <button type="button" className="btn btn-ghost text-sm" onClick={() => (abort.current?.abort(), setMessages([]))}>
            {t.tutor.newChat}
          </button>
        )}
      </PageHeader>

      <label className="mb-5 block max-w-md">
        <span className="mb-1.5 block text-sm font-semibold">{t.tutor.context}</span>
        <select value={lessonId} onChange={(e) => setLessonId(e.target.value)} className="field">
          <option value="">{t.tutor.noContext}</option>
          {lessons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.title[locale]}
            </option>
          ))}
        </select>
      </label>

      <div className="flex-1 space-y-4" aria-live="polite">
        {messages.length === 0 && (
          <div className="card flex flex-col items-center p-8 text-center">
            <span className="flex size-14 items-center justify-center rounded-lg bg-brand-soft text-brand-strong">
              <SparkIcon className="size-7" />
            </span>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {starters.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="chip border border-line bg-paper px-3.5 py-2 text-sm text-ink hover:border-brand hover:bg-brand-soft">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[85%] rounded-lg rounded-br-lg bg-ink px-5 py-3 text-white">
              <span className="sr-only">{t.tutor.you}: </span>
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          ) : (
            <div key={i} className="card mr-auto max-w-[92%] rounded-bl-lg px-5 py-4">
              <span className="sr-only">{t.tutor.tutorName}: </span>
              {m.content ? <Reply text={m.content} /> : <span className="inline-block animate-pulse text-ink-soft">{t.common.loading}</span>}
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-bad-soft px-4 py-3 text-bad">
          {error}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="sticky bottom-20 mt-6 lg:bottom-6"
      >
        <div className="card flex items-end gap-2 p-2 shadow-lift">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
            rows={draft.includes("\n") ? 4 : 1}
            maxLength={4000}
            placeholder={t.tutor.placeholder}
            aria-label={t.tutor.placeholder}
            className="max-h-48 flex-1 resize-none bg-transparent px-3 py-2.5 focus:outline-none"
          />
          {busy ? (
            <button type="button" className="btn btn-ghost" onClick={() => abort.current?.abort()}>
              {t.tutor.stop}
            </button>
          ) : (
            <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>
              {t.tutor.send}
            </button>
          )}
        </div>
        <p className="mt-2 px-2 text-center text-xs text-ink-soft">{t.tutor.disclaimer}</p>
      </form>
    </div>
  );
}
